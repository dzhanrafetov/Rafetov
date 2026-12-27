import { useEffect, useLayoutEffect, useRef } from "react";
import { useLocation, useNavigationType } from "react-router-dom";
import { stripLang } from "../i18n";

const HEADER_OFFSET = 70;
const STORE = "scroll-positions";
const USER_EVENTS = ["wheel", "touchstart", "keydown"] as const;

// При предварителното генериране на страниците няма window и useLayoutEffect би дал предупреждение.
const useIsoLayoutEffect = typeof window === "undefined" ? useEffect : useLayoutEffect;

/** Докъде е стигнал посетителят на всяка страница от историята. Пази се и при презареждане на раздела. */
const positions: Record<string, number> = {};

const persist = () => {
  try {
    sessionStorage.setItem(STORE, JSON.stringify(positions));
  } catch {
    // Частен режим или пълно хранилище: остава само паметта на отворената страница.
  }
};

/** Само при презареждане и връщане от друг сайт; при нов адрес страницата започва отгоре. */
const loadStored = () => {
  const nav = performance.getEntriesByType("navigation")[0] as PerformanceNavigationTiming | undefined;
  if (nav?.type !== "reload" && nav?.type !== "back_forward") return;
  try {
    Object.assign(positions, JSON.parse(sessionStorage.getItem(STORE) ?? "{}"));
  } catch {
    // Повреден запис: започваме начисто.
  }
};

/**
 * Връща на запомненото място още преди страницата да се покаже. Ако тя още се зарежда и е по-къса,
 * опитва пак, докато порасне (до 3 s), и спира веднага щом посетителят скролне сам.
 */
function restore(top: number, restoring: { current: boolean }) {
  restoring.current = true;
  let observer: ResizeObserver | null = null;
  const go = () => window.scrollTo({ top, left: 0, behavior: "instant" });
  const stop = () => {
    observer?.disconnect();
    clearTimeout(timer);
    restoring.current = false;
    USER_EVENTS.forEach((ev) => window.removeEventListener(ev, stop));
  };
  const timer = window.setTimeout(stop, 3000);
  USER_EVENTS.forEach((ev) => window.addEventListener(ev, stop, { passive: true }));
  go();
  observer = new ResizeObserver(go);
  observer.observe(document.body);
  return stop;
}

/**
 * При смяна на страница скролва в началото, а при адрес с hash (напр. "/#services",
 * използван от header/footer, когато сме на правна страница) изчаква lazy секцията
 * да се монтира и скролва до нея.
 *
 * При „назад“ и „напред“ връща веднага на същото място. Браузърът би го направил сам, но заради
 * scroll-behavior: smooth се вижда как страницата се превърта от началото дотам.
 *
 * Смяната само на езика (напр. "/" → "/en") НЕ скролва — посетителят остава където е.
 */
export default function ScrollManager() {
  const { pathname, hash, search, key } = useLocation();
  const navType = useNavigationType();
  const prevPage = useRef<string | null>(null);
  const entry = useRef("");
  const restoring = useRef(false);

  useIsoLayoutEffect(() => {
    window.history.scrollRestoration = "manual";
    loadStored();
    const save = () => {
      if (entry.current && !restoring.current) positions[entry.current] = window.scrollY;
    };
    window.addEventListener("scroll", save, { passive: true });
    window.addEventListener("pagehide", persist);
    return () => {
      window.removeEventListener("scroll", save);
      window.removeEventListener("pagehide", persist);
      window.history.scrollRestoration = "auto";
    };
  }, []);

  useIsoLayoutEffect(() => {
    const page = stripLang(pathname);
    // При първото зареждане не местим страницата: посетителят може вече да е започнал да скролва.
    const stay = prevPage.current === null || prevPage.current === page;
    prevPage.current = page;
    entry.current = `${key}|${pathname}`;

    const saved = navType === "POP" ? positions[entry.current] : undefined;
    if (saved !== undefined) return restore(saved, restoring);

    if (!hash) {
      if (!stay) window.scrollTo({ top: 0, left: 0, behavior: "instant" });
      positions[entry.current] = window.scrollY;
      return;
    }

    const id = decodeURIComponent(hash.slice(1));
    const timers: number[] = [];
    let attempts = 0;
    let cancelled = false;
    let observer: ResizeObserver | null = null;

    const scrollToEl = (el: HTMLElement) => {
      const top = el.getBoundingClientRect().top + window.scrollY - HEADER_OFFSET;
      window.scrollTo({ top, behavior: "instant" });
    };

    // Ако посетителят започне да скролва сам, спираме да го "връщаме" към секцията.
    const stop = () => {
      cancelled = true;
      observer?.disconnect();
      timers.forEach(clearTimeout);
    };
    USER_EVENTS.forEach((ev) => window.addEventListener(ev, stop, { passive: true }));

    const tryScroll = () => {
      const el = document.getElementById(id);
      if (el) {
        scrollToEl(el);
        // Lazy секциите и снимките променят височината на страницата след първия скрол.
        // Следим промените в размера и коригираме позицията, докато layout-ът се успокои (до ~4 s).
        observer = new ResizeObserver(() => {
          if (!cancelled) scrollToEl(el);
        });
        observer.observe(document.body);
        timers.push(window.setTimeout(() => observer?.disconnect(), 4000));
        return;
      }
      // Секциите се зареждат lazy — опитваме до ~6 секунди (setTimeout не се спира в неактивен таб като rAF).
      if (attempts++ < 120) timers.push(window.setTimeout(tryScroll, 50));
    };

    tryScroll();
    return () => {
      stop();
      USER_EVENTS.forEach((ev) => window.removeEventListener(ev, stop));
    };
  }, [pathname, hash, search, key, navType]);

  return null;
}
