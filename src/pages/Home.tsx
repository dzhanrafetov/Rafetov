/**
 * Началната страница (редизайн 2026-12): черно-бяла, къса, на прост език. Единственият цвят са работите на клиентите.
 * Ред: hero → проекти и държави → защо сайт → какво правим → реклама с резултати → онлайн магазини →
 * отзиви → как започваме → въпроси → запитване със снимката на Джан.
 */
import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Eye, FileText, HardHat, Megaphone, MessageCircle, Monitor, MonitorSmartphone, PencilLine, Phone, ReceiptText, Rocket, Search, ShoppingCart, SprayCan, Truck, CreditCard } from "lucide-react";
import Flag from "../components/Flag";
import LeadForm from "../components/LeadForm";
import ReviewItem from "../components/ReviewItem";
import { Arrow, DARK, FaqList, GHOST, H1, H2, IconTile, LEAD, LIGHT, ShotTrio, SiteShot, Steps, WRAP } from "../components/ui";
import ViberIcon from "../components/ViberIcon";
import WhatsAppIcon from "../components/WhatsAppIcon";
import { GoogleG } from "../components/GoogleRating";
import { BUSINESS, GOOGLE_REVIEWS, VIBER_HREF, googleReviewsUrl, whatsappHref } from "../constants/business";
import { PROJECT_BASE, branchPath, liveShot, projectPath, projectsFor, type Project } from "../constants/projects";
import { useSeo } from "../hooks/useSeo";
import { useLang, withLang, type Lang } from "../i18n";
import { HOME, REVIEW_PICKS } from "../i18n/sections/home";
import { SITE_ORIGIN, organizationJsonLd } from "../seo/head";
import { SERVICES, servicePath } from "../services";
import { COMMON } from "../services/extras";

const ROW_ICONS = { sites: Monitor, ads: Megaphone, shop: ShoppingCart };
const CARE_ICONS = [Eye, ReceiptText, MessageCircle];
const SHOP_ICONS = [CreditCard, Truck, PencilLine, Megaphone];
const STEP_ICONS = [MessageCircle, FileText, MonitorSmartphone, Rocket];

export default function Home() {
  const { lang, href, t } = useLang();
  const c = HOME[lang];
  useSeo({
    title: c.meta.title,
    description: c.meta.description,
    path: "/",
    jsonLd: [
      organizationJsonLd(lang),
      { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: c.faq.items.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) },
      { "@context": "https://schema.org", "@type": "ItemList", itemListElement: c.services.rows.map((r, i) => {
        const s = SERVICES.find((x) => x.key === r.key);
        return { "@type": "ListItem", position: i + 1, item: { "@type": "Service", name: r.name, description: r.text, ...(s ? { url: `${SITE_ORIGIN}${withLang(servicePath(s, lang), lang)}` } : {}), provider: { "@id": `${SITE_ORIGIN}/#organization` } } };
      }) },
    ],
  });

  const all = projectsFor(lang);
  const byId = (id: string) => all.find((p) => p.id === id);
  const picks = Object.keys(c.work.items).map(byId).filter((p): p is Project => !!p);
  const title = (p: Project) => t.work.titles?.[p.id] ?? p.title;
  const rating = GOOGLE_REVIEWS.rating.toLocaleString(lang, { minimumFractionDigits: 1 });

  return (
    <main className="overflow-x-clip bg-paper text-night">
      <Hero lang={lang} rating={rating} countries={new Set(all.map((p) => p.country)).size} />

      {/* Проекти */}
      <section id="work" className="scroll-mt-20 pb-16 pt-14 sm:pb-24 sm:pt-20">
        <div className={WRAP}>
          <div className="lg:flex lg:items-end lg:justify-between lg:gap-10">
            <div>
              <h2 className={`${H2} max-w-[16ch] lg:max-w-[22ch]`}>{c.work.h2}</h2>
              <p className={LEAD}>{c.work.sub}</p>
            </div>
            <Link to={href(PROJECT_BASE[lang])} className={`${GHOST} mt-6 max-lg:hidden`}>{c.work.all}<Arrow /></Link>
          </div>
          <div className="mt-9 grid grid-cols-2 gap-x-3.5 gap-y-9 sm:mt-12 sm:gap-x-6 md:gap-y-12">
            {picks.map((p, i) => (
              <ProjectCard key={p.id} p={p} title={title(p)} small={i > 1} to={href(projectPath(p, lang))} view={c.work.view} country={t.countries[p.country!]} {...c.work.items[p.id]} />
            ))}
          </div>
          <Link to={href(PROJECT_BASE[lang])} className={`${GHOST} mt-10 lg:hidden`}>{c.work.all}<Arrow /></Link>
          <Countries all={all} title={title} heading={c.work.countriesTitle} sub={c.work.countriesSub} />
        </div>
      </section>

      <Why lang={lang} />

      {/* Какво правим */}
      <section id="services" className="scroll-mt-20 py-14 sm:py-24">
        <div className={WRAP}>
          <h2 className={H2}>{c.services.h2}</h2>
          <ul className="mt-8 border-t-2 border-night sm:mt-12">
            {c.services.rows.map((r) => {
              const s = SERVICES.find((x) => x.key === r.key);
              return (
                <li key={r.key} className="border-b border-line">
                  <Link to={s ? href(servicePath(s, lang)) : href("/#contact")} className="group grid gap-x-8 gap-y-2 py-7 lg:grid-cols-[1.05fr_1.2fr_auto] lg:items-center lg:py-9">
                    <h3 className="flex items-center gap-4 text-[24px] font-extrabold leading-[1.1] tracking-[-0.02em] sm:text-[32px]"><IconTile I={ROW_ICONS[r.key]} />{r.name}</h3>
                    <p className="max-w-[44ch] text-pretty text-[18px] leading-[1.45] text-mute">{r.text}</p>
                    <span className="mt-1 flex items-center justify-between gap-4 text-[19px] font-bold lg:mt-0 lg:min-w-[230px]">
                      {r.side}
                      <span className="flex h-11 w-11 items-center justify-center rounded-full border-2 border-night transition-colors group-hover:bg-night group-hover:text-paper"><Arrow /></span>
                    </span>
                  </Link>
                </li>
              );
            })}
          </ul>
          <div className="mt-10 lg:flex lg:items-center lg:gap-8">
            <p className="shrink-0 text-[18px] font-bold">{c.services.whoTitle}</p>
            <div className="mt-4 grid gap-2.5 sm:grid-cols-3 lg:mt-0 lg:flex-1">
              {[
                { I: HardHat, l: c.services.who.build, to: href(branchPath("build", lang)) },
                { I: SprayCan, l: c.services.who.clean, to: href(projectPath(byId("alpha-reiniging")!, lang)) },
                { I: ShoppingCart, l: c.services.who.shop, to: href(branchPath("shop", lang)) },
              ].map((w) => (
                <Link key={w.l} to={w.to} className="flex min-h-[56px] items-center justify-between gap-3 rounded-xl bg-fog px-5 text-[17px] font-semibold transition-colors hover:bg-night hover:text-paper"><span className="flex items-center gap-3"><w.I className="h-[22px] w-[22px] shrink-0" strokeWidth={1.9} aria-hidden />{w.l}</span><Arrow /></Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Реклама */}
      <section id="ads" className="scroll-mt-20 bg-night py-14 text-paper sm:py-24">
        <div className={WRAP}>
          <h2 className={`${H2} max-w-[17ch]`}>{c.ads.h2}</h2>
          <p className={`${LEAD} !text-[#c4c4c1]`}>{c.ads.sub}</p>
          <dl className="mt-9 grid border-t border-[#3a3a39] sm:mt-14 md:grid-cols-3">
            {c.ads.results.map((r, i) => (
              <div key={r.who} className={`flex items-center gap-5 border-b border-[#3a3a39] py-6 md:block md:border-b-0 md:py-9 ${i ? "md:border-l md:pl-8" : "md:pr-8"}`}>
                <dt className="w-[112px] shrink-0 text-[68px] font-extrabold leading-[0.9] tracking-[-0.05em] md:w-auto md:text-[128px]">{r.n}</dt>
                <dd className="md:mt-5">
                  <p className="text-[19px] font-bold leading-tight sm:text-[21px]">{r.unit}</p>
                  <p className="mt-1.5 text-[16px] leading-snug text-[#c4c4c1]">{r.who}</p>
                </dd>
              </div>
            ))}
          </dl>
          <p className="mt-5 text-pretty text-[15px] text-[#a3a3a0]">{c.ads.note}</p>
          <Link to={href(servicePath(SERVICES.find((x) => x.id === "ads")!, lang))} className="mt-4 inline-flex min-h-[48px] items-center gap-2 text-[17px] font-bold underline decoration-2 underline-offset-[6px]">{COMMON[lang].more}<Arrow /></Link>
          <div className="mt-12 grid gap-8 rounded-[20px] bg-[#1b1b1a] p-6 sm:p-9 lg:grid-cols-[1fr_1.35fr] lg:items-center lg:gap-14">
            <div>
              <h3 className="text-balance text-[26px] font-extrabold leading-[1.12] tracking-[-0.02em] sm:text-[32px]">{c.ads.careTitle}</h3>
              <Link to={href("/?service=ads#contact")} className={`${LIGHT} mt-7 max-lg:hidden`}>{c.ads.cta}<Arrow /></Link>
            </div>
            <ul className="divide-y divide-[#3a3a39]">
              {c.ads.care.map((x, i) => { const I = CARE_ICONS[i]; return <li key={x} className="flex items-center gap-4 py-4 text-pretty text-[18px] font-medium leading-[1.4] first:pt-0 last:pb-0 sm:text-[20px]"><I className="h-6 w-6 shrink-0" strokeWidth={1.9} aria-hidden />{x}</li>; })}
            </ul>
            <Link to={href("/?service=ads#contact")} className={`${LIGHT} lg:hidden`}>{c.ads.cta}<Arrow /></Link>
          </div>
        </div>
      </section>

      <Shops lang={lang} />
      <Reviews lang={lang} rating={rating} />

      {/* Как започваме */}
      <section id="process" className="scroll-mt-20 bg-fog py-14 sm:py-24">
        <div className={WRAP}>
          <h2 className={H2}>{c.process.h2}</h2>
          <p className={LEAD}>{c.process.sub}</p>
          <Steps steps={c.process.steps} icons={STEP_ICONS} />
        </div>
      </section>

      {/* Въпроси */}
      <section id="faq" className="scroll-mt-20 py-14 sm:py-24">
        <div className={`${WRAP} lg:grid lg:grid-cols-[1fr_1.5fr] lg:gap-16`}>
          <h2 className={`${H2} lg:sticky lg:top-32 lg:self-start`}>{c.faq.h2}</h2>
          <FaqList items={c.faq.items} />
        </div>
      </section>

      <Contact lang={lang} />
    </main>
  );
}

function Hero({ lang, rating, countries }: { lang: Lang; rating: string; countries: number }) {
  const { href } = useLang();
  const c = HOME[lang];
  return (
    <section id="hero" className="pt-[72px] lg:pt-[84px]">
      <div className={`${WRAP} grid pb-4 pt-8 lg:grid-cols-[1fr_1.08fr] lg:gap-14 lg:pb-8 lg:pt-12`}>
        <div className="contents lg:flex lg:flex-col lg:justify-between">
          <div className="order-1 max-lg:text-center lg:pt-6">
            <h1 className={H1}>{c.hero.h1}</h1>
            <p className="mx-auto mt-4 max-w-[36ch] text-pretty text-[18px] leading-[1.45] text-mute sm:text-[21px] lg:mx-0 lg:mt-6">{c.hero.sub}</p>
          </div>
          <div className="order-3 mt-6 lg:mt-9">
            <div className="grid gap-3 sm:flex max-lg:sm:justify-center">
              <Link to={href("/#contact")} className={DARK}>{c.hero.cta}<Arrow /></Link>
              <Link to={href("/#work")} className={GHOST}>{c.hero.cta2}</Link>
            </div>
            <div className="mt-8 grid grid-cols-3 border-t border-line pt-5 lg:mt-10">
              {[
                { n: rating, l: c.hero.reviews.replace("{n}", String(GOOGLE_REVIEWS.count)), url: googleReviewsUrl(lang) },
                { n: String(countries), l: c.hero.countries, to: "/#work" },
                { n: c.hero.reply, l: c.hero.replyLabel, to: "/#contact" },
              ].map(({ n, l, url, to }, i) => {
                const cls = "group block rounded-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-night";
                const body = <>
                  <span className="block whitespace-nowrap text-[23px] font-extrabold leading-none tracking-[-0.02em] sm:text-[32px]">{n}</span>
                  <span className="block mt-1.5 text-balance text-[13px] leading-[1.25] text-mute transition-colors group-hover:text-night min-[380px]:text-[14px] sm:text-[16px]">{l}</span>
                </>;
                return (
                  <div key={l} className={`px-1 max-lg:text-center lg:px-0 min-[380px]:px-2 ${i ? "border-l border-line lg:pl-6" : ""}`}>
                    {url ? <a href={url} target="_blank" rel="noopener noreferrer" className={cls}>{body}</a> : <Link to={href(to!)} className={cls}>{body}</Link>}
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Истински сайтове от три държави */}
        <div role="group" aria-label={c.hero.showcase} className="order-2 mt-7 lg:order-none lg:mt-0">
          <ShotTrio ids={["chef-resat-site", "emis-cleaning", "beca"]} eager />
        </div>
      </div>
    </section>
  );
}

/** Снимката е винаги цяла. На телефон първите два проекта са на цял ред, останалите по два. */
function ProjectCard({ p, title, what, made, small, to, view, country }: { p: Project; title: string; what: string; made: string; small: boolean; to: string; view: string; country: string }) {
  return (
    <Link to={to} className={`group flex flex-col ${small ? "" : "max-md:col-span-2"}`}>
      <SiteShot id={p.id} alt="" />
      <div className={`flex items-center justify-between gap-4 ${small ? "mt-3 md:mt-4" : "mt-4"}`}>
        <h3 className={`min-w-0 font-extrabold leading-tight tracking-[-0.02em] md:text-[28px] ${small ? "text-[19px]" : "text-[24px]"}`}>{title}</h3>
        <span className={`shrink-0 items-center gap-2 text-[16px] font-semibold ${small ? "hidden md:inline-flex" : "inline-flex"}`}><Flag code={p.country!} className="h-[15px] w-[22px] rounded-[2px] ring-1 ring-line" />{country}</span>
      </div>
      {/* На компютър „Вижте проекта“ е вдясно, под държавата; на телефон и таблет остава под описанието. */}
      <div className="flex flex-1 flex-col lg:mt-1 lg:flex-row lg:items-end lg:justify-between lg:gap-6">
        <div className="min-w-0">
          <p className={`mt-1 leading-snug text-mute md:text-[17px] lg:mt-0 ${small ? "text-[15px]" : "text-[17px]"}`}>{what}</p>
          <p className={`font-semibold leading-snug md:text-[17px] ${small ? "text-[15px]" : "text-[17px]"}`}>{made}</p>
        </div>
        <span className={`mt-auto inline-flex shrink-0 items-center gap-2 self-start pt-3 font-bold md:text-[17px] lg:mt-0 lg:translate-y-[5px] lg:self-end lg:pt-0 ${small ? "text-[15px]" : "text-[17px]"}`}><span className="border-b-2 border-night pb-0.5">{view}</span><ArrowRight className="h-[18px] w-[18px] transition-transform motion-safe:group-hover:translate-x-1" aria-hidden /></span>
      </div>
    </Link>
  );
}

/** По държави, чуждите първо. Дванайсет, за да са пълни редовете (4 × 3 и 6 × 2). */
const COUNTRY_SITES = ["maremov", "concrete-art", "alpha-reiniging", "het-pitta-loft", "beca", "innenausbau-ahmedov", "hh-edelstahl", "emis-cleaning", "santander", "hotel-fenix", "active-solar", "czpo"];

/** Само на компютър: на телефон знамената при проектите и „6 държави“ в началото вече го казват. */
function Countries({ all, title, heading, sub }: { all: Project[]; title: (p: Project) => string; heading: string; sub: string }) {
  const { t, lang, href } = useLang();
  const list = COUNTRY_SITES.map((id) => all.find((p) => p.id === id)).filter((p): p is Project => !!p);
  return (
    <div className="mt-20 rounded-[20px] bg-fog p-6 max-md:hidden lg:p-9">
      <div className="flex flex-wrap items-baseline justify-between gap-x-8 gap-y-1">
        <h3 className="text-[28px] font-extrabold tracking-[-0.02em]">{heading}</h3>
        <p className="text-[17px] text-mute">{sub}</p>
      </div>
      <ul className="mt-7 grid grid-cols-4 gap-x-3.5 gap-y-7 lg:gap-x-5 xl:grid-cols-6">
        {list.map((p) => (
          <li key={p.id} className="min-w-0">
            <Link to={href(projectPath(p, lang))} className="group block">
              <SiteShot id={p.id} alt="" className="!rounded-[10px]" />
              <span className="mt-3 flex items-center gap-2 text-[16px] font-bold leading-tight"><Flag code={p.country!} className="h-[14px] w-[21px] shrink-0 rounded-[2px] ring-1 ring-line" /><span className="min-w-0 truncate">{t.countries[p.country!]}</span></span>
              <span className="mt-1 block truncate text-[15px] leading-snug text-mute transition-colors group-hover:text-night">{title(p)}</span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

/** Защо сайт: един и същ човек търси фирмата в Google — без сайт и със сайт. */
function Why({ lang }: { lang: Lang }) {
  const c = HOME[lang].why;
  const card = (label: string, body: ReactNode, end: string, strong: boolean) => (
    <div className={`overflow-hidden rounded-[18px] bg-paper ring-1 ${strong ? "ring-2 ring-night" : "ring-line"}`}>
      <div className="flex items-center gap-3 p-3.5 sm:p-4">
        <span className="flex h-11 min-w-0 flex-1 items-center gap-2.5 rounded-full border border-[#c9c9c6] px-4 text-[16px]"><Search className="h-4 w-4 shrink-0" aria-hidden /><span className="truncate">{c.query}</span></span>
        <span className="shrink-0 text-[15px] font-bold sm:text-[17px]">{label}</span>
      </div>
      {body}
      <p className={`px-4 py-3.5 text-center text-[17px] font-bold leading-snug sm:text-[19px] ${strong ? "bg-night text-paper" : "bg-[#dededc]"}`}>{end}</p>
    </div>
  );
  return (
    <section id="why" className="scroll-mt-20 bg-fog py-14 sm:py-24">
      <div className={`${WRAP} lg:grid lg:grid-cols-[1fr_1.05fr] lg:items-center lg:gap-16`}>
        <div>
          <h2 className={H2}>{c.h2.split(/(?<=\.) /).map((x) => <span key={x} className="block text-balance">{x}</span>)}</h2>
          <p className={LEAD}>{c.text}</p>
        </div>
        <div className="mt-8 grid gap-4 sm:gap-5 lg:mt-0">
          {card(c.without, <p className="px-4 pb-6 pt-3 text-center text-[16px] text-mute sm:text-[18px]">{c.nothing}</p>, c.withoutEnd, false)}
          {card(c.withSite, <img src={liveShot("creative-homes")} alt="CreativeHomes" width={1600} height={1000} loading="lazy" decoding="async" className="block aspect-[16/10] w-full border-t border-line object-cover sm:aspect-[16/8.6] sm:object-top" />, c.withEnd, true)}
        </div>
      </div>
    </section>
  );
}

function Shops({ lang }: { lang: Lang }) {
  const { href } = useLang();
  const c = HOME[lang].shops;
  return (
    <section id="shops" className="scroll-mt-20 py-14 sm:py-24">
      <div className={`${WRAP} grid lg:grid-cols-[1fr_1.02fr] lg:items-center lg:gap-16`}>
        <div className="contents lg:block">
          <div className="order-1">
            <h2 className={H2}>{c.h2}</h2>
            <p className={LEAD}>{c.sub}</p>
          </div>
          <div className="order-3">
            <dl className="mt-7 grid grid-cols-2 gap-x-5 gap-y-6 border-t-2 border-night pt-6 sm:block sm:pt-0 lg:mt-9">
              {c.points.map((p, i) => { const I = SHOP_ICONS[i]; return (
                <div key={p.t} className="gap-x-6 border-line sm:grid sm:grid-cols-[226px_1fr] sm:items-center sm:border-b sm:py-4">
                  <dt className="text-[19px] font-bold sm:flex sm:items-center sm:gap-3"><I className="h-6 w-6 shrink-0 max-sm:mb-2" strokeWidth={1.9} aria-hidden />{p.t}</dt>
                  <dd className="mt-1 text-pretty text-[16px] leading-[1.4] text-mute sm:mt-0 sm:text-[17px]">{p.d}</dd>
                </div>
              ); })}
            </dl>
            <div className="mt-7 grid gap-3 sm:flex">
              <Link to={href("/?service=shop#contact")} className={DARK}>{c.cta}<Arrow /></Link>
              <Link to={href(servicePath(SERVICES.find((x) => x.id === "shop")!, lang))} className={GHOST}>{COMMON[lang].more}<Arrow /></Link>
            </div>
          </div>
        </div>
        <div className="order-2 mt-8 lg:order-none lg:mt-0"><ShotTrio ids={["vulcho", "zirve1", "printtopia"]} /></div>
      </div>
    </section>
  );
}

function BlackStars() {
  return (
    <span className="inline-flex gap-0.5" aria-hidden>
      {[0, 1, 2, 3, 4].map((i) => <svg key={i} viewBox="0 0 20 20" className="h-[18px] w-[18px]" fill="currentColor"><path d="M10 1.5l2.6 5.3 5.9.9-4.3 4.1 1 5.8L10 14.9l-5.2 2.7 1-5.8L1.5 7.7l5.9-.9z" /></svg>)}
    </span>
  );
}

function Reviews({ lang, rating }: { lang: Lang; rating: string }) {
  const c = HOME[lang].reviews;
  const url = googleReviewsUrl(lang);
  return (
    <section id="reviews" className="scroll-mt-20 border-t border-line py-14 sm:py-24">
      <div className={WRAP}>
        <div className="lg:flex lg:items-end lg:justify-between">
          <h2 className={H2}>{c.h2}</h2>
          <p className="mt-4 flex items-center gap-3 text-[19px] font-bold lg:mt-0"><GoogleG className="h-6 w-6" />{rating}<BlackStars /></p>
        </div>
        <ul className="mt-8 border-t-2 border-night sm:mt-12 md:grid md:grid-cols-2 md:gap-x-12 lg:grid-cols-3">
          {REVIEW_PICKS.map(({ name, country }, i) => <ReviewItem key={name} name={name} country={country} className={i > 2 ? "max-md:hidden" : ""} />)}
        </ul>
        <a href={url} target="_blank" rel="noopener noreferrer" className={`${DARK} mt-9`}>
          <span className="flex h-7 w-7 items-center justify-center rounded-full bg-paper"><GoogleG className="h-[18px] w-[18px]" /></span>
          {c.all.replace("{n}", String(GOOGLE_REVIEWS.count))}
        </a>
      </div>
    </section>
  );
}

function Contact({ lang }: { lang: Lang }) {
  const { t } = useLang();
  const c = HOME[lang].contact;
  const direct = "flex h-14 items-center justify-center gap-2.5 rounded-xl border border-[#565654] px-4 text-[17px] font-semibold transition-colors hover:bg-paper hover:text-night focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-paper";
  return (
    <section id="contact" className="scroll-mt-16 bg-night py-14 text-paper sm:py-24">
      <div className={`${WRAP} grid lg:grid-cols-[1fr_1fr] lg:gap-16`}>
        <div className="flex flex-col">
          <h2 className={H2}>{c.h2}</h2>
          <div className="mt-7 flex items-center gap-5 lg:mt-9 lg:flex-1 lg:flex-col lg:items-stretch lg:gap-6">
            <img src="/about/dzhan-bw.webp" alt={c.photoAlt} width={900} height={1000} loading="lazy" decoding="async" className="h-[150px] w-[124px] shrink-0 rounded-[16px] object-cover object-[45%_15%] lg:h-0 lg:min-h-[340px] lg:w-full lg:flex-1 lg:object-[50%_22%]" />
            <p className="text-pretty text-[19px] font-medium leading-[1.4] lg:text-[22px]">{c.text}</p>
          </div>
        </div>
        <div className="mt-8 lg:mt-0">
          <div className="rounded-[20px] bg-paper p-5 text-night sm:p-8"><LeadForm /></div>
          <p className="mb-3 mt-7 text-[17px] font-semibold text-[#c4c4c1]">{c.or}</p>
          <div className="grid grid-cols-2 gap-2.5">
            <a href={BUSINESS.phoneHref} className={`${direct} col-span-2 text-[19px]`}><Phone className="h-5 w-5 fill-current" strokeWidth={0} aria-hidden />{BUSINESS.phone}</a>
            <a href={VIBER_HREF} target="_blank" rel="noopener noreferrer" className={direct}><ViberIcon className="h-5 w-5" />Viber</a>
            <a href={whatsappHref(t.whatsapp.text)} target="_blank" rel="noopener noreferrer" className={direct}><WhatsAppIcon className="h-5 w-5" />WhatsApp</a>
          </div>
        </div>
      </div>
    </section>
  );
}
