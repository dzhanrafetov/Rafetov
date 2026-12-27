/**
 * /stroiteli — страницата за рекламата в Meta (видео → тази страница → обаждане).
 * Пренесена 1:1 от reklama-meta/ramka/ramka-f.html. /stroitelstvo е отделна страница и не се пипа.
 * /stroiteli/blagodarya — след изпратена форма: номерът, от който ще звъня, и бутон за Viber. Lead към Meta се праща оттук.
 * Стиловете са в stroiteli.css (всичко под .st) и се вграждат в HTML-а, за да няма примигване при пререндера.
 */
import { GOOGLE_REVIEWS } from "../constants/business";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import css from "./stroiteli.css?raw";
import { useSeo } from "../hooks/useSeo";
import { useLang } from "../i18n";
import { startPixelWithoutBanner, trackPixel } from "../service/metaPixel";
import { attributionLine } from "../service/attribution";
import sendEmail from "../service/emailService";

export const STROITELI_PATH = "/stroiteli";
export const STROITELI_THANKS_PATH = "/stroiteli/blagodarya";

const PHONE_HREF = "tel:+359897758062";
const PHONE_TEXT = "+359 897 758 062";
const VIBER_HREF = "https://viber.me/359897758062";
const NAME_KEY = "stroiteli_ime";
const SENT_KEY = "stroiteli_sent";

const TEAM = [
  { value: "Сам", label: "Сам" },
  { value: "2–5", label: "2–5" },
  { value: "Над 5", label: "Над 5" },
];

type Site = { id: string; name: string; what: string; place?: string; domain: string };
const SITES: Site[] = [
  { id: "creativehomes", name: "CreativeHomes", what: "интериор и ремонт", domain: "creativehomes.bg" },
  { id: "pachka", name: "Пачка Стил", what: "ремонти", domain: "pachkastil.com" },
  { id: "korn", name: "Korn Metal", what: "метални конструкции", domain: "korn-metal.com" },
  { id: "gs", name: "GS Aluminium", what: "зимни градини и дограма", domain: "gsaluminium.com" },
  { id: "mig", name: "МИГ Инженеринг", what: "геодезия", domain: "migbulgaria.com" },
  { id: "dudo", name: "Дудо Строй", what: "строителен хипермаркет", domain: "d-group.bg" },
  { id: "ahmedov", name: "Ahmedov", what: "вътрешни ремонти", place: "Hanau, Германия", domain: "innenausbau-ahmedov.de" },
  { id: "solar", name: "Active Solar", what: "фотоволтаици", domain: "activesolar-energy.com" },
  { id: "taupe", name: "Taupe", what: "жилищна сграда", domain: "taupe.bg" },
  { id: "nnbau", name: "N&N Bau", what: "хидроизолация", place: "Duisburg, Германия", domain: "nnbau-sanierung.de" },
  { id: "bk", name: "BK Handwerk", what: "прозорци", place: "München, Германия", domain: "bauelemente-handwerk.de" },
  { id: "hh", name: "H&H Edelstahl", what: "неръждаема стомана", place: "Berlin, Германия", domain: "edelstahl-gastro.de" },
];

const ASSET = "/stroiteli";

function Fonts() {
  return (
    <>
      <link rel="preconnect" href="https://fonts.googleapis.com" />
      <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
      <link
        rel="stylesheet"
        href="https://fonts.googleapis.com/css2?family=IBM+Plex+Mono:wght@400;500&family=IBM+Plex+Sans:wght@400;500;700&subset=cyrillic&display=swap"
      />
      <style dangerouslySetInnerHTML={{ __html: css }} />
    </>
  );
}

function Header() {
  return (
    <header className="site-header">
      <div className="col">
        <div className="header-inner">
          <span className="brand">RAFETOV</span>
        </div>
      </div>
    </header>
  );
}

function useOnlyBg() {
  const { setAlternates } = useLang();
  useEffect(() => {
    setAlternates({ bg: STROITELI_PATH, en: "/", de: "/", nl: "/" });
  }, [setAlternates]);
}

type Shot = { src: string; alt: string; caption: string } | null;

function LeadForm() {
  const navigate = useNavigate();
  const [state, setState] = useState<"idle" | "sending" | "failed">("idle");
  const trapRef = useRef<HTMLInputElement>(null);

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    form.querySelectorAll<HTMLInputElement>("input[type=text], input[type=tel]").forEach((i) => (i.value = i.value.trim()));
    if (!form.checkValidity()) {
      form.reportValidity();
      return;
    }
    const data = new FormData(form);
    const team = String(data.get("team") ?? "");
    const work = String(data.get("work") ?? "");
    const phone = String(data.get("phone") ?? "");
    const name = String(data.get("name") ?? "");
    const trap = trapRef.current?.value ?? "";

    const goThanks = () => {
      try {
        sessionStorage.setItem(NAME_KEY, name);
        sessionStorage.setItem(SENT_KEY, "1");
      } catch {
        // блокирано хранилище: благодарността е без име и без Lead
      }
      navigate(STROITELI_THANKS_PATH);
    };
    if (trap) return goThanks();

    setState("sending");
    const service = "Строители (реклама в Meta)";
    const details = [`Колко души: ${team}`, `Дейност и град: ${work}`].join("\n");
    const viaTelegram = async () => {
      const res = await fetch("/api/lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name, phone, email: "", service, reply: "Обаждане", message: attributionLine(),
          team, work, lang: "bg", page: window.location.pathname, source: "stroiteli", website: trap,
        }),
      });
      const json = (await res.json().catch(() => ({}))) as { ok?: boolean };
      if (!res.ok || !json.ok) throw new Error(`lead ${res.status}`);
    };
    const viaEmail = () => sendEmail({ name: name || "—", email: "", phone, service, message: `${details}\n\n${attributionLine()}` });
    const results = await Promise.allSettled([viaTelegram(), viaEmail()]);
    if (results.some((r) => r.status === "fulfilled")) goThanks();
    else setState("failed");
  };

  return (
    <form className="lead-form" id="lead-form" onSubmit={onSubmit} noValidate={false}>
      <fieldset className="team">
        <legend>Колко души работите?</legend>
        <div className="team-opts">
          {TEAM.map((t, i) => (
            <label key={t.value}>
              <input type="radio" name="team" value={t.value} required={i === 0} />
              <span>{t.label}</span>
            </label>
          ))}
        </div>
      </fieldset>

      <div className="field">
        <label htmlFor="work">Дейност и град</label>
        <input id="work" name="work" type="text" placeholder="напр. покриви, Пловдив" required maxLength={200} />
      </div>

      <div className="field">
        <label htmlFor="phone">Телефон</label>
        <input id="phone" name="phone" type="tel" inputMode="tel" autoComplete="tel" required maxLength={40} />
      </div>

      <div className="field">
        <label htmlFor="name">Име</label>
        <input id="name" name="name" type="text" autoComplete="given-name" required maxLength={80} />
      </div>

      {/* Скрито поле за ботове. */}
      <input ref={trapRef} type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" style={{ position: "absolute", left: "-9999px", width: 1, height: 1, opacity: 0 }} />

      <button className="submit-btn" type="submit" disabled={state === "sending"}>
        {state === "sending" ? "Изпращам…" : "Обади ми се"}
      </button>
      {state === "failed" && (
        <p className="form-note" role="alert" style={{ color: "#161616" }}>
          Не успях да го изпратя. Звънни ми директно на <a className="mono-phone" href={PHONE_HREF}>{PHONE_TEXT}</a> или пиши във <a href={VIBER_HREF}>Viber</a>.
        </p>
      )}
      <p className="privacy">
        Ползвам номера ти само за да ти звънна за това запитване. Страницата ползва Meta Pixel, за да виждам коя реклама работи.{" "}
        <a href="/privacy" target="_blank" rel="noopener">Лични данни</a>
      </p>

      <p className="form-note">
        Работя сам. Обаждам се лично до следващия работен ден. Ако рекламата няма смисъл за твоята дейност, ще ти го кажа директно.
      </p>
    </form>
  );
}

function Lightbox({ shot, onClose }: { shot: Shot; onClose: () => void }) {
  const ref = useRef<HTMLDialogElement>(null);
  const scroller = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (shot && !d.open) {
      if (scroller.current) scroller.current.scrollTop = 0;
      d.showModal?.();
    } else if (!shot && d.open) d.close();
  }, [shot]);
  return (
    <dialog
      ref={ref}
      className="lightbox"
      aria-label="Снимка"
      onClose={onClose}
      onClick={(e) => {
        if (e.target === ref.current || e.target === scroller.current) onClose();
      }}
    >
      <button type="button" className="lightbox-close" onClick={onClose}>
        Затвори ×
      </button>
      <div className="lightbox-scroll" ref={scroller}>
        {shot && <img src={shot.src} alt={shot.alt} />}
        <p className="lightbox-domain">{shot?.caption}</p>
      </div>
    </dialog>
  );
}

function Landing() {
  const [shot, setShot] = useState<Shot>(null);

  return (
    <>
      <main>
        <div className="col">
          <section className="intro" aria-labelledby="main-heading">
            <h1 id="main-heading">За какви обекти искаш да ти звънят?</h1>
            <p className="lead">Правя сайта и рекламата. Ти вдигаш телефона.</p>
          </section>

          <section className="form-section" id="form-top" aria-label="Запитване">
            <LeadForm />
          </section>

          <section className="proof" aria-label="Резултати и опит">
            <p className="proof-text">
              От 18 октомври до 14 ноември 2026 г. фирма за перголи, огради и зип щори от Варна получи <strong>193 запитвания</strong> от рекламата.
            </p>
            <p className="proof-note">Запитвания, не сключени сделки.</p>

            <p className="proof-text proof-second">
              Направил съм <strong>12 сайта</strong> на строителни фирми. <strong>5,0 в Google</strong> от {GOOGLE_REVIEWS.count} отзива.
            </p>
          </section>
        </div>

        <div className="sites-band" aria-label="Примери на изработени сайтове">
          <div className="sites-strip">
            {SITES.map((s) => (
              <figure className="site-item" key={s.id}>
                <button
                  type="button"
                  className="shot"
                  aria-label={`Увеличи: Сайтът на ${s.name} на телефон`}
                  onClick={() => setShot({ src: `${ASSET}/golemi/${s.id}.webp`, alt: `Сайтът на ${s.name} на телефон`, caption: s.domain })}
                >
                  <img src={`${ASSET}/telefon/${s.id}.webp`} alt={`Сайтът на ${s.name} на телефон`} width={585} height={996} loading="lazy" />
                </button>
                <figcaption>
                  <b>{s.name}</b>
                  <br />
                  {s.what}
                  {s.place && (
                    <>
                      <br />
                      {s.place}
                    </>
                  )}
                  <br />
                  <span className="domain">{s.domain}</span>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>

        <div className="col">
          <a
            className="back-btn"
            href="#form-top"
            onClick={(e) => {
              e.preventDefault();
              document.getElementById("form-top")?.scrollIntoView({ behavior: "smooth", block: "start" });
              window.setTimeout(() => document.getElementById("work")?.focus({ preventScroll: true }), 500);
            }}
          >
            Искам да ми се обадиш ↑
          </a>
        </div>
      </main>

      <footer className="site-footer">
        <div className="col">
          <div className="footer-inner">
            <p className="contact-line">
              Не ти се попълва? Пиши във{" "}
              <a href={VIBER_HREF} onClick={() => trackPixel("Contact", { content_name: "stroiteli_viber" })}>Viber</a> или{" "}
              <a href="https://wa.me/359897758062" onClick={() => trackPixel("Contact", { content_name: "stroiteli_whatsapp" })}>WhatsApp</a>, или звънни на{" "}
              <a className="mono-phone" href={PHONE_HREF} onClick={() => trackPixel("Contact", { content_name: "stroiteli_phone" })}>{PHONE_TEXT}</a>.
            </p>
            <p className="colophon">
              Rafetov · <a href="/">rafetov.com</a>
            </p>
          </div>
        </div>
      </footer>

      <Lightbox shot={shot} onClose={() => setShot(null)} />
    </>
  );
}

function Thanks() {
  const [ime, setIme] = useState("");
  useEffect(() => {
    try {
      setIme((sessionStorage.getItem(NAME_KEY) || "").trim());
      // Lead само веднъж и само след истинско изпращане (не при презареждане или директно отваряне).
      if (sessionStorage.getItem(SENT_KEY) === "1") {
        sessionStorage.removeItem(SENT_KEY);
        trackPixel("Lead", { content_name: "stroiteli_form" });
      }
    } catch {
      // няма хранилище
    }
    window.scrollTo(0, 0);
  }, []);

  return (
    <main className="thanks">
      <div className="col">
        <h1>{ime ? `Записах ти номера, ${ime}.` : "Записах ти номера."}</h1>
        <p className="lead">Ще ти звънна лично до следващия работен ден.</p>

        <div className="number">
          <small>Ще те търся от този номер:</small>
          <span className="number-text">{PHONE_TEXT}</span>
          <a className="viber-btn" href={`${ASSET}/rafetov.vcf`} download="Rafetov.vcf" type="text/vcard">
            Запази контакта
          </a>
        </div>

        <p className="note">
          Ако имаш сайт или Facebook страница, прати ми ги във{" "}
          <a href={VIBER_HREF} onClick={() => trackPixel("Contact", { content_name: "stroiteli_thanks_viber" })}>Viber</a>. Ще ги погледна преди да се чуем.
        </p>
      </div>
    </main>
  );
}

const THANKS_CSS = `
.st .thanks { padding-top: 36px; padding-bottom: 56px; }
.st .thanks .lead { color: var(--ink); }
.st .number { margin-top: 24px; padding-block: 18px; border-top: 1px solid var(--line); border-bottom: 1px solid var(--line); }
.st .number small { display: block; font-size: 0.9375rem; color: var(--muted); }
.st .number-text { display: block; margin-top: 4px; font-family: var(--mono); font-size: 1.375rem; font-weight: 500; color: var(--ink); white-space: nowrap; }
.st .note a { color: var(--ink); font-weight: 500; }
.st .number .viber-btn { margin-top: 14px; }
.st .note { margin-top: 18px; font-size: 1rem; color: var(--muted); text-wrap: pretty; }
.st .viber-btn { display: flex; align-items: center; justify-content: center; min-height: 56px; margin-top: 16px; padding: 14px 20px; font-size: 1.125rem; font-weight: 700; color: var(--ink); text-decoration: none; background-color: var(--accent); border: 1.5px solid var(--ink); border-radius: var(--radius); }
.st .viber-btn:hover { outline: 1.5px solid var(--ink); outline-offset: -4px; }
.st .submit-btn:disabled { opacity: 0.7; cursor: progress; }
@media (min-width: 720px) { .st .thanks { padding-top: 52px; } }
`;

export default function Stroiteli() {
  const { pathname } = useLocation();
  const thanks = pathname.replace(/\/$/, "") === STROITELI_THANKS_PATH;
  useOnlyBg();
  // Пикселът тръгва веднага, без банер (виж startPixelWithoutBanner).
  useEffect(() => {
    startPixelWithoutBanner();
  }, []);
  useSeo({
    title: thanks ? "Записах ти номера | Rafetov" : "За какви обекти искаш да ти звънят? | Rafetov",
    description: "Правя сайта и рекламата във Facebook и Instagram за строителни фирми и майстори. Ти вдигаш телефона.",
    path: thanks ? STROITELI_THANKS_PATH : STROITELI_PATH,
    alternates: { bg: thanks ? STROITELI_THANKS_PATH : STROITELI_PATH },
  });

  return (
    <div className="st" lang="bg">
      <Fonts />
      <style dangerouslySetInnerHTML={{ __html: THANKS_CSS }} />
      <Header />
      {thanks ? <Thanks /> : <Landing />}
    </div>
  );
}
