/**
 * Meta Pixel само след съгласие (за рекламите към /stroitelstvo).
 *
 * ID-то идва от променливата VITE_META_PIXEL_ID (Vercel → Settings → Environment Variables, или .env.local
 * локално). Празна ли е — пикселът не се зарежда и банерът за съгласие не се показва.
 *
 * Събития: PageView след съгласие; Lead само при успешно изпратена форма; Contact при клик на WhatsApp/Viber/телефон.
 * Изборът (приемам / отказвам) се пази в localStorage под ключ CONSENT_KEY.
 *
 * При `npm run dev` скриптът на Facebook НЕ се зарежда: събитията само се пишат в конзолата („[meta-pixel]“),
 * за да може пътят да се тества, без да се праща нищо към Meta.
 */

type Fbq = ((...args: unknown[]) => void) & { callMethod?: (...a: unknown[]) => void; queue?: unknown[]; loaded?: boolean; version?: string; push?: unknown };

declare global {
  interface Window {
    fbq?: Fbq;
    _fbq?: Fbq;
  }
}

export type Consent = "granted" | "denied";

const PIXEL_ID = String(import.meta.env.VITE_META_PIXEL_ID ?? "").trim();
const CONSENT_KEY = "rafetov_ads_consent";
const OPEN_EVENT = "rafetov:consent-open";
const CHANGE_EVENT = "rafetov:consent-change";

let started = false;

/** Има ли сложено ID на пиксел. Без него няма пиксел и няма банер. */
export const pixelConfigured = (): boolean => PIXEL_ID.length > 0;

export function getConsent(): Consent | null {
  try {
    const v = localStorage.getItem(CONSENT_KEY);
    return v === "granted" || v === "denied" ? v : null;
  } catch {
    return null;
  }
}

export function setConsent(value: Consent) {
  try {
    localStorage.setItem(CONSENT_KEY, value);
  } catch {
    // блокирано хранилище: изборът важи само до затваряне на страницата
  }
  if (value === "granted") startPixel(true);
  else if (started) window.fbq?.("consent", "revoke");
  window.dispatchEvent(new CustomEvent(CHANGE_EVENT, { detail: value }));
}

/** Отваря банера отново (линкът „Бисквитки“ във футъра). */
export function openConsent() {
  window.dispatchEvent(new Event(OPEN_EVENT));
}
export const CONSENT_OPEN_EVENT = OPEN_EVENT;

function installFbq() {
  if (window.fbq) return;
  if (import.meta.env.DEV) {
    // Само за разработка: нищо не отива към Meta.
    window.fbq = ((...args: unknown[]) => console.info("[meta-pixel]", ...args)) as Fbq;
    return;
  }
  // Стандартният код на Meta Pixel (fbevents.js), без <noscript> картинката.
  const f = window;
  const n = function (...args: unknown[]) {
    if (n.callMethod) n.callMethod(...args);
    else n.queue!.push(args);
  } as Fbq;
  f.fbq = n;
  if (!f._fbq) f._fbq = n;
  n.push = n;
  n.loaded = true;
  n.version = "2.0";
  n.queue = [];
  const s = document.createElement("script");
  s.async = true;
  s.src = "https://connect.facebook.net/en_US/fbevents.js";
  document.head.appendChild(s);
}

/** Зарежда пиксела и праща PageView — само ако има ID и съгласие. Безопасно е да се вика многократно. */
export function startPixel(justGranted = false) {
  if (typeof window === "undefined" || !PIXEL_ID) return;
  if (getConsent() !== "granted" && !justGranted) return;
  if (started) {
    window.fbq?.("consent", "grant");
    return;
  }
  started = true;
  installFbq();
  window.fbq?.("init", PIXEL_ID);
  window.fbq?.("track", "PageView");
}

/**
 * Само за /stroiteli (решение на Джан, 27 ное 2026, за първите седмици на рекламата): пикселът тръгва веднага, без банер,
 * както на taupe.bg. Политиката за поверителност го описва така. Отказ може да се даде от „Отказвам“ (ако банерът се покаже другаде)
 * — тогава не тръгва и тук.
 */
export function startPixelWithoutBanner() {
  if (typeof window === "undefined" || !PIXEL_ID || started) return;
  if (getConsent() === "denied") return;
  started = true;
  installFbq();
  window.fbq?.("init", PIXEL_ID);
  window.fbq?.("track", "PageView");
}

/** Стандартно събитие. Нищо не прави, ако пикселът не е тръгнал (няма ID, няма съгласие или е отказан). */
export function trackPixel(event: "Lead" | "Contact", params?: Record<string, string>) {
  if (!started || getConsent() === "denied") return;
  window.fbq?.("track", event, params ?? {});
}

/** Абонамент за промяна на избора (за банера). */
export function onConsentChange(cb: (v: Consent) => void): () => void {
  const h = (e: Event) => cb((e as CustomEvent<Consent>).detail);
  window.addEventListener(CHANGE_EVENT, h);
  return () => window.removeEventListener(CHANGE_EVENT, h);
}
