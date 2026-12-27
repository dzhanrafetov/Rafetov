/**
 * /stroitelstvo: страницата за строителни фирми (връзката в биото на видеата, футърът). Само на български.
 * В същия черно-бял вид като останалите страници (Джан, 27.12.2026): без цени, без гаранции и с един срок
 * навсякъде, до 24 часа. Числата са общите от началната страница (HOME.ads.results).
 */
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { track } from "@vercel/analytics";
import { CalendarX, Check, FileText, LoaderCircle, Megaphone, MessageCircle, MessagesSquare, Monitor, MonitorSmartphone, Phone, Rocket, SearchX } from "lucide-react";
import { AdPicks } from "../components/AdCards";
import Flag from "../components/Flag";
import { PHONE_PATTERN, sanitizePhone } from "../components/FormField";
import { GoogleG, Stars } from "../components/GoogleRating";
import ReviewItem from "../components/ReviewItem";
import TradeIcon, { type TradeKey } from "../components/TradeIcons";
import { Arrow, DARK, FaqList, GHOST, H1, H2, IconTile, LEAD, Problems, Results, ShotTrio, SiteShot, Steps, WRAP } from "../components/ui";
import ViberIcon from "../components/ViberIcon";
import WhatsAppIcon from "../components/WhatsAppIcon";
import { BUSINESS, GOOGLE_REVIEWS, ROUTES, VIBER_HREF, googleReviewsUrl, whatsappHref } from "../constants/business";
import { ADS_UI, BUILDER_ADS } from "../constants/projectAds";
import { branchPath, projectPath, projectsFor, type Project } from "../constants/projects";
import { useSeo } from "../hooks/useSeo";
import { useLang } from "../i18n";
import { HOME } from "../i18n/sections/home";
import { SITE_ORIGIN } from "../seo/head";
import { attributionLine } from "../service/attribution";
import sendEmail from "../service/emailService";
import { COMMON } from "../services/extras";

export const BUILDERS_PATH = "/stroitelstvo";

const WA_TEXT = "Здравейте! Имам строителна фирма и искам сайт / реклама.";

const TRADES: { key: TradeKey; label: string }[] = [
  { key: "roof", label: "Покриви" },
  { key: "pvc", label: "PVC дограма" },
  { key: "pergola", label: "Перголи" },
  { key: "renovation", label: "Ремонти" },
  { key: "waterproof", label: "Хидроизолация" },
  { key: "drywall", label: "Гипсокартон" },
  { key: "solar", label: "Соларни" },
  { key: "metal", label: "Метал" },
  { key: "excavation", label: "Изкопи" },
  { key: "survey", label: "Геодезия" },
];

const PAINS = [
  { t: "Питат „Колко струва баня?“ и толкова.", d: "Слагаме форма, която пита какво, къде и на кой телефон да звъннете." },
  { t: "Плащам реклама, а идват само харесвания.", d: "Рекламата ни води човека до обаждане или запитване." },
  { t: "Нямам сайт или е стар.", d: "Правим нов, с вашите обекти и с телефона ви на видно място." },
];

/** Шест проекта с по две-три думи; всички са в бранша „Строителство“. */
const WORK: { id: string; note: string }[] = [
  { id: "creative-homes", note: "Ремонт и интериор, София" },
  { id: "concrete-art", note: "Подове от смола, Арнувил" },
  { id: "innenausbau-ahmedov", note: "Довършителни работи, Ханау" },
  { id: "active-solar", note: "Фотоволтаици" },
  { id: "pachka-stil", note: "Ремонти, Търговище и Шумен" },
  { id: "hh-edelstahl", note: "Неръждаема стомана, Берлин" },
];

const GET = [
  { I: Monitor, title: "Сайт", items: ["Вашите обекти и снимки, подредени за телефон", "Бутони за обаждане, WhatsApp и Viber", "Форма за оглед", "На български, немски или друг език", "Без месечен абонамент"] },
  { I: Megaphone, title: "Реклама", items: ["Във Facebook, Instagram и Google", "Подготвяме снимките и текстовете", "Гледаме я всеки ден", "Казваме ви колко е похарчено и какво е дошло", "Може и без наш сайт"] },
];

const STEPS = [
  { t: "Пишете ни", d: "Казвате какво работите и къде." },
  { t: "Получавате цена", d: "До 24 часа, преди да сте платили нещо." },
  { t: "Виждате го", d: "Сайта и рекламите ги гледате, преди да ги пуснем." },
  { t: "Пускаме", d: "И оставаме до вас, ако нещо потрябва." },
];

const FAQ = [
  { q: "Колко струва?", a: "Зависи от работата: колко страници, на колко езика и иска ли ви се и реклама. Казваме точната цена до 24 часа, преди да започнем." },
  { q: "За колко време става?", a: "Сайтът обикновено е готов за 1–2 седмици. Рекламата я пускаме, щом одобрите снимките и текстовете." },
  { q: "Какво трябва от мен?", a: "Снимки от обекти, и от телефона стават, и какво работите. Текстовете ги пишем ние." },
  { q: "Ще ми дойдат ли запитвания?", a: "Различно е при всяка фирма, затова не обещаваме брой. Показваме ви истинските числа, каквито са." },
  { q: "Работите ли за фирми в чужбина?", a: "Да, например за български фирми в Германия и Франция. Говорим на български, а сайтът е на езика на клиентите ви." },
];

/** Поемаме до толкова нови фирми на месец (Джан, 13.11.2026). */
const NEW_CLIENTS_PER_MONTH = 2;

export default function Builders() {
  const { t, lang, setAlternates } = useLang();
  const home = HOME[lang];
  const k = COMMON[lang];

  useSeo({
    title: "Сайт и реклама за строителни фирми | Rafetov",
    description: "Сайтове и реклама във Facebook, Instagram и Google за строителни фирми и майстори. Вижте какво сме направили. Отговаряме до 24 часа.",
    path: BUILDERS_PATH,
    alternates: { bg: BUILDERS_PATH },
    image: "/builders/og-stroiteli-2.jpg",
    jsonLd: [
      {
        "@context": "https://schema.org",
        "@type": "Service",
        name: "Сайт и реклама за строителни фирми",
        serviceType: "Изработка на сайт и реклама",
        audience: { "@type": "BusinessAudience", name: "Строителни фирми и майстори" },
        areaServed: ["BG", "DE", "AT", "BE", "NL", "FR"],
        url: `${SITE_ORIGIN}${BUILDERS_PATH}`,
        provider: { "@id": `${SITE_ORIGIN}/#organization` },
        inLanguage: "bg",
      },
      { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: FAQ.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) },
    ],
  });

  // Само на български: превключвателят на език води към началната страница на другия език (не към 404).
  useEffect(() => {
    setAlternates({ bg: BUILDERS_PATH, en: "/", de: "/", nl: "/" });
  }, [setAlternates]);

  const all = projectsFor(lang);
  const work = WORK.map((w) => ({ ...w, p: all.find((p) => p.id === w.id) })).filter((x): x is typeof x & { p: Project } => !!x.p);
  const onCta = (cta: string) => () => track("builders_cta", { cta, src: new URLSearchParams(window.location.search).get("utm_source") || "direct" });
  const wa = whatsappHref(WA_TEXT);
  const rating = GOOGLE_REVIEWS.rating.toLocaleString(lang, { minimumFractionDigits: 1 });

  return (
    <main className="overflow-x-clip bg-paper text-night">
      <header className={`${WRAP} grid pb-14 pt-[104px] sm:pb-20 lg:grid-cols-[1.02fr_1fr] lg:items-center lg:gap-14 lg:pt-[132px]`}>
        <div className="contents lg:block">
          <div className="order-1 max-lg:text-center">
            <h1 className={H1}>Сайт и реклама за строителни фирми</h1>
            <p className={`${LEAD} mx-auto lg:mx-0`}>Хората виждат обектите ви и знаят къде да звъннат. Отговаряме до 24 часа.</p>
          </div>
          <div className="order-3 mt-7">
            <div className="grid gap-3 max-lg:sm:justify-center sm:flex">
              <a href={wa} target="_blank" rel="noopener noreferrer" onClick={onCta("hero_whatsapp")} className={DARK}><WhatsAppIcon className="h-6 w-6" />Пишете в WhatsApp</a>
              <a href="#b-work" onClick={onCta("hero_projects")} className={GHOST}>Вижте проектите</a>
            </div>
            <a href={googleReviewsUrl(lang)} target="_blank" rel="noopener noreferrer" className="mt-4 flex min-h-[44px] items-center gap-2.5 text-[16px] font-semibold underline-offset-4 hover:underline max-lg:justify-center"><GoogleG className="h-5 w-5" />{rating}<Stars className="h-4 w-4" /><span className="text-mute">{GOOGLE_REVIEWS.count} отзива</span></a>
          </div>
        </div>
        <div className="order-2 mt-7 lg:mt-0"><ShotTrio ids={["maremov", "nn-bau", "gs-aluminium"]} eager /></div>
      </header>

      <section className="bg-night py-14 text-paper sm:py-20">
        <div className={WRAP}>
          <h2 className={H2}>{home.ads.sub}</h2>
          <Results />
          <p className="mt-5 text-pretty text-[15px] text-[#a3a3a0]">{home.ads.note}</p>
        </div>
      </section>

      <section className="py-14 sm:py-24">
        <div className={WRAP}>
          <h2 className={H2}>{k.problems}</h2>
          <Problems items={PAINS} icons={[MessagesSquare, CalendarX, SearchX]} />
        </div>
      </section>

      <section id="b-work" className="scroll-mt-16 bg-fog py-14 sm:py-24">
        <div className={WRAP}>
          <h2 className={H2}>Наши сайтове на строители</h2>
          <ul className="mt-8 grid grid-cols-2 gap-x-3.5 gap-y-7 sm:mt-12 sm:gap-x-6 sm:gap-y-10 lg:grid-cols-3">
            {work.map(({ p, note }) => {
              const title = t.work.titles?.[p.id] ?? p.title;
              return (
                <li key={p.id}>
                  <Link to={projectPath(p, "bg")} className="group block">
                    <SiteShot id={p.id} alt={`Сайтът на ${title}`} />
                    <span className="mt-3 flex items-center gap-2 text-[16px] font-bold leading-tight sm:text-[19px]"><Flag code={p.country!} className="h-[13px] w-[19px] shrink-0 rounded-[2px] ring-1 ring-line" /><span className="min-w-0 truncate">{title}</span></span>
                    <span className="mt-1 block text-pretty text-[14px] leading-snug text-mute sm:text-[16px]">{note}</span>
                  </Link>
                </li>
              );
            })}
          </ul>
          <Link to={branchPath("build", lang)} onClick={onCta("all_builders")} className={`${GHOST} mt-9 sm:mt-12`}>Всички строителни проекти<Arrow /></Link>
          <h3 className="mt-14 text-[24px] font-extrabold leading-tight tracking-[-0.02em] sm:mt-20 sm:text-[30px]">Работим за</h3>
          <ul className="mt-5 grid grid-cols-2 gap-2.5 md:grid-cols-5 md:gap-3.5" style={{ "--trade-accent": "currentColor" } as React.CSSProperties}>
            {TRADES.map((tr) => (
              <li key={tr.key} className="flex min-h-[60px] items-center gap-3 rounded-xl bg-paper px-3.5 text-[15px] font-semibold leading-tight ring-1 ring-line sm:px-4 sm:text-[17px]">
                <TradeIcon name={tr.key} className="h-7 w-7 shrink-0" />{tr.label}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="py-14 sm:py-24">
        <div className={WRAP}>
          <h2 className={H2}>{ADS_UI[lang].title}</h2>
          <AdPicks ids={BUILDER_ADS} />
        </div>
      </section>

      <section className="bg-fog py-14 sm:py-24">
        <div className={WRAP}>
          <h2 className={H2}>Какво получавате</h2>
          <div className="mt-8 grid gap-3.5 sm:mt-12 md:grid-cols-2 md:gap-5">
            {GET.map((g) => (
              <div key={g.title} className="rounded-[20px] bg-paper p-6 ring-1 ring-line sm:p-9">
                <h3 className="flex items-center gap-4 text-[24px] font-extrabold leading-tight tracking-[-0.02em] sm:text-[30px]"><IconTile I={g.I} />{g.title}</h3>
                <ul className="mt-6 grid gap-3.5">
                  {g.items.map((x) => <li key={x} className="flex gap-3.5 text-pretty text-[18px] font-medium leading-[1.4]"><Check className="mt-1 h-5 w-5 shrink-0" strokeWidth={2.75} aria-hidden />{x}</li>)}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-night py-14 text-paper sm:py-24">
        <div className={WRAP}>
          <h2 className={H2}>{k.process}</h2>
          <Steps steps={STEPS} icons={[MessageCircle, FileText, MonitorSmartphone, Rocket]} dark />
        </div>
      </section>

      <section className="py-14 sm:py-20">
        <div className={WRAP}>
          <div className="lg:flex lg:items-end lg:justify-between">
            <h2 className={H2}>{k.reviews}</h2>
            <a href={googleReviewsUrl(lang)} target="_blank" rel="noopener noreferrer" className="mt-4 inline-flex min-h-[44px] items-center gap-3 text-[19px] font-bold underline-offset-4 hover:underline"><GoogleG className="h-6 w-6" />{rating}<Stars className="h-[18px] w-[18px]" /></a>
          </div>
          <ul className="mt-7 border-t-2 border-night md:grid md:grid-cols-3 md:gap-x-12">
            <ReviewItem name="Aptula Cholak" country="DE" />
            <ReviewItem name="CONCRETE ART" country="FR" />
            <ReviewItem name="Богомил Ивайлов" country="BG" className="max-md:hidden" />
          </ul>
        </div>
      </section>

      <section className="border-t border-line py-14 sm:py-20">
        <div className={`${WRAP} lg:grid lg:grid-cols-[1fr_1.5fr] lg:gap-16`}>
          <h2 className={`${H2} lg:sticky lg:top-32 lg:self-start`}>Въпроси</h2>
          <FaqList items={FAQ} />
        </div>
      </section>

      <section id="contact" className="scroll-mt-16 bg-night py-14 text-paper sm:py-20">
        <div className={`${WRAP} grid lg:grid-cols-2 lg:items-center lg:gap-16`}>
          <div>
            <h2 className={H2}>Нямате време да пишете? Ние звъним.</h2>
            <p className={`${LEAD} !text-[#c4c4c1]`}>Оставете телефон и ви се обаждаме до 24 часа. Поемаме до {NEW_CLIENTS_PER_MONTH} нови фирми на месец, за да имаме време за всяка.</p>
          </div>
          <div className="mt-8 rounded-[20px] bg-paper p-5 text-night sm:p-8 lg:mt-0">
            <CallbackForm onSent={() => track("builders_lead", { src: new URLSearchParams(window.location.search).get("utm_source") || "direct" })} />
            <div className="mt-6 grid grid-cols-3 gap-2 border-t border-line pt-6 text-[14px] font-semibold min-[380px]:text-[15px] sm:gap-2.5 sm:text-[17px]">
              {[
                { l: "Обадете се", h: BUSINESS.phoneHref, i: <Phone className="h-5 w-5 fill-current" strokeWidth={0} aria-hidden />, c: "phone" },
                { l: "Viber", h: VIBER_HREF, i: <ViberIcon className="h-6 w-6" />, c: "viber" },
                { l: "WhatsApp", h: wa, i: <WhatsAppIcon className="h-6 w-6" />, c: "whatsapp" },
              ].map((x) => (
                <a key={x.c} href={x.h} {...(x.c === "phone" ? {} : { target: "_blank", rel: "noopener noreferrer" })} onClick={onCta(`final_${x.c}`)} className="flex min-h-[64px] flex-col items-center justify-center gap-1.5 rounded-xl border border-[#c9c9c6] px-1 leading-none transition-colors hover:border-night sm:min-h-[56px] sm:flex-row">{x.i}{x.l}</a>
              ))}
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

const PHONE_RE = new RegExp(`^(?:${PHONE_PATTERN})$`);

/** Две полета: телефон (задължително) и име (по желание). Отива в Telegram (/api/lead) и по имейл като резерва. */
function CallbackForm({ onSent }: { onSent: () => void }) {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [trap, setTrap] = useState("");
  const [error, setError] = useState("");
  const [state, setState] = useState<"idle" | "sending" | "sent" | "failed">("idle");

  const submit = async (ev: React.FormEvent<HTMLFormElement>) => {
    ev.preventDefault();
    if (state === "sending") return;
    if (!PHONE_RE.test(phone.trim())) {
      setError("Напишете телефон, на който да ви звъннем.");
      document.getElementById("b-phone")?.focus();
      return;
    }
    if (trap) return setState("sent");
    setState("sending");
    const message = `Строителна фирма — иска обаждане (страница за строители).\n\n${attributionLine()}`;
    const service = "Сайт / реклама за строителна фирма";
    const viaTelegram = async () => {
      const res = await fetch("/api/lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name: name.trim(), phone: phone.trim(), email: "", service, reply: "Обаждане", message, lang: "bg", page: window.location.pathname, source: "builders", website: trap }),
      });
      const data = (await res.json().catch(() => ({}))) as { ok?: boolean };
      if (!res.ok || !data.ok) throw new Error(`lead ${res.status}`);
    };
    const viaEmail = () => sendEmail({ name: name.trim() || "—", email: "", phone: phone.trim(), service, message });
    const results = await Promise.allSettled([viaTelegram(), viaEmail()]);
    if (results.some((r) => r.status === "fulfilled")) {
      setState("sent");
      onSent();
    } else {
      setState("failed");
    }
  };

  if (state === "sent") {
    return (
      <div role="status" className="flex min-h-[220px] flex-col items-center justify-center text-center">
        <span className="flex h-14 w-14 items-center justify-center rounded-full bg-night text-paper"><Check className="h-7 w-7" strokeWidth={2.5} aria-hidden /></span>
        <p className="mt-5 text-[26px] font-extrabold leading-tight tracking-[-0.02em]">Готово. Ще ви звъннем.</p>
      </div>
    );
  }

  const field = "h-[52px] w-full rounded-xl border bg-paper px-4 text-[17px] text-night placeholder:text-[#767674] transition-colors focus:border-night focus:outline-none focus:ring-1 focus:ring-night";
  return (
    <form onSubmit={submit} noValidate className="relative">
      <div className="grid gap-4">
        <div>
          <label htmlFor="b-phone" className="mb-1.5 block text-[16px] font-bold">Телефон</label>
          <input id="b-phone" type="tel" inputMode="tel" autoComplete="tel" value={phone} onChange={(e) => { setPhone(sanitizePhone(e.target.value)); setError(""); }}
            aria-invalid={!!error} aria-describedby={error ? "b-phone-err" : undefined} className={`${field} ${error ? "border-[#b3261e]" : "border-[#c9c9c6]"}`} />
          {error && <p id="b-phone-err" role="alert" className="mt-1.5 text-[15px] font-medium text-[#b3261e]">{error}</p>}
        </div>
        <div>
          <label htmlFor="b-name" className="mb-1.5 block text-[16px] font-bold">Име <span className="font-normal text-mute">(по желание)</span></label>
          <input id="b-name" type="text" autoComplete="name" maxLength={80} value={name} onChange={(e) => setName(e.target.value)} className={`${field} border-[#c9c9c6]`} />
        </div>
      </div>
      <input type="text" name="website" tabIndex={-1} autoComplete="off" value={trap} onChange={(e) => setTrap(e.target.value)} className="hidden" aria-hidden />
      {state === "failed" && (
        <div role="alert" className="mt-4 rounded-xl border border-[#b3261e] px-4 py-3 text-[16px] leading-snug">Не се изпрати. Пишете ни в WhatsApp или звъннете на {BUSINESS.phone}.</div>
      )}
      <button type="submit" disabled={state === "sending"} className="mt-5 inline-flex h-14 w-full items-center justify-center gap-2 rounded-xl bg-night px-6 text-[18px] font-bold text-paper transition-colors hover:bg-[#2c2c2b] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-night disabled:opacity-60">
        {state === "sending" && <LoaderCircle className="h-5 w-5 animate-spin" aria-hidden />}
        {state === "sending" ? "Изпращаме…" : "Обадете ми се"}
      </button>
      <p className="mt-3 text-center text-[14px] leading-snug text-mute">Телефонът ви служи само за да ви се обадим. <Link to={ROUTES.privacy} className="underline underline-offset-2 hover:text-night">Поверителност</Link></p>
    </form>
  );
}
