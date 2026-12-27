/**
 * Страница на проект (/proekti/<id>, /en/projects/<id> …) в езика на началната страница.
 * Сърцето ѝ е истинският сайт на клиента: цялата страница, заснета от живия адрес, се превърта бавно
 * в рамка на браузър и до нея в телефон. Без генерирани картинки и без измислени резултати —
 * само какво включва сайтът, отзивът на клиента (ако има) и услугата, с която е направен.
 */
import { useEffect, useRef, useState } from "react";
import { Link as RouterLink, useParams } from "react-router-dom";
import { type LucideIcon, ArrowLeft, ArrowRight, ArrowUpRight, Bookmark, Check, ChevronRight, Forward, Globe, Heart, Languages, LayoutDashboard, Lock, Megaphone, MessageCircle, Monitor, MoreHorizontal, Pause, Play, QrCode, Search, Send, ShoppingCart, ThumbsUp, X } from "lucide-react";
import { FaFacebook, FaInstagram } from "react-icons/fa";
import { useLang, withLang } from "../i18n";
import { useSeo } from "../hooks/useSeo";
import { SITE_ORIGIN } from "../seo/head";
import { PROJECT_BASE, findBranch, findProject, fullShot, liveShot, projectAlternates, projectPath, projectsFor, type Project } from "../constants/projects";
import { CASE_STUDIES } from "../constants/caseStudies";
import { CASE_DETAILS, type CaseDetail, type CaseCopy } from "../constants/caseDetails";
import { ADS_UI, AD_WORDS, PROJECT_ADS, type AdCreative, type ProjectAds } from "../constants/projectAds";
import { REVIEWS, type Review } from "../constants/reviews";
import { GOOGLE_REVIEWS, googleReviewsUrl, whatsappHref } from "../constants/business";
import { SERVICES, servicePath } from "../services";
import { COMMON } from "../services/extras";
import { servicesCopy } from "../i18n/sections/services";
import { projectPageCopy } from "../i18n/sections/projectPage";
import { GoogleG, Stars } from "../components/GoogleRating";
import { IconTile } from "../components/ui";
import WhatsAppIcon from "../components/WhatsAppIcon";
import { CardsGrid } from "./OnlinePresenceCTA";
import { REVIEW_TRANSLATIONS } from "./reviewTranslations";
import NotFound from "./NotFound";
import ProjectsIndex from "./ProjectsIndex";

const BTN =
  "inline-flex h-14 items-center justify-center gap-2.5 rounded-[14px] bg-accent px-7 text-[15px] font-semibold text-ink shadow-[0_6px_20px_-8px_rgb(var(--accent)/.45)] transition-[transform,box-shadow] duration-300 hover:-translate-y-0.5 hover:shadow-[0_10px_26px_-8px_rgb(var(--accent)/.6)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent-text";
/** Лека сянка: заглавието под снимката трябва да се чете (Джан, 26.12.2026). */
const SHADOW = "shadow-[0_22px_40px_-22px_rgba(0,0,0,.5),0_6px_16px_-8px_rgba(0,0,0,.22)]";

const SERVICE_ICONS: Partial<Record<(typeof SERVICES)[number]["id"], LucideIcon>> = { site: Monitor, ads: Megaphone, shop: ShoppingCart, menu: QrCode, platform: LayoutDashboard };

export default function ProjectPage() {
  const { slug = "" } = useParams();
  const { lang } = useLang();
  // /proekti/stroitelstvo и другите браншове живеят под същия адрес като проектите.
  const branch = findBranch(lang, slug);
  if (branch) return <ProjectsIndex key={branch} branch={branch} />;
  const project = findProject(lang, slug);
  if (!project) return <NotFound />;
  return <ProjectView key={project.id} project={project} />;
}

function ProjectView({ project: p }: { project: Project }) {
  const { lang, t, href } = useLang();
  const cs = t.work.caseStudy;
  const s = projectPageCopy[lang];
  const title = t.work.titles?.[p.id] ?? p.title;
  const description = t.work.projects[p.id];
  const detail = CASE_DETAILS[p.id];
  const caseCopy = detail?.copy[lang];
  const ads = PROJECT_ADS[p.id];
  // При разширено case study списъкът „Какво включва“ се повтаря — показваме само подробните секции.
  const included = caseCopy ? [] : CASE_STUDIES[p.id]?.[lang].includes ?? [];
  const review = p.review ? REVIEWS.find((r) => r.name === p.review) : undefined;
  const path = projectPath(p, lang);
  const url = `${SITE_ORIGIN}${withLang(path, lang)}`;
  const typeLabel = t.work.tags[p.tag];
  const service = SERVICES.find((x) => x.tag === p.tag);
  // Проект с реклама: двете услуги една до друга.
  const services = [service, ads ? SERVICES.find((x) => x.id === "ads") : undefined].filter((x) => x !== undefined);
  const brief = href(`/?service=${service?.key ?? "sites"}#contact`);
  const host = p.href ? new URL(p.href).hostname.replace(/^www\./, "") : undefined;

  const all = projectsFor(lang);
  const i = all.findIndex((x) => x.id === p.id);
  const prev = all[(i - 1 + all.length) % all.length];
  const next = all[(i + 1) % all.length];
  const more = all.filter((x) => x.id !== p.id && x.tag === p.tag && x.id !== prev.id && x.id !== next.id).slice(0, 3);

  const facts = [
    typeLabel,
    ads && servicesCopy[lang].items.ads.name,
    p.country && t.countries[p.country],
    // При проект с реклама езикът е в описанието, за да останат етикетите на един ред на телефон.
    !ads && p.siteLangs && p.siteLangs.map((c) => t.reviews.langs[c as keyof typeof t.reviews.langs] ?? c.toUpperCase()).join(", "),
  ].filter(Boolean) as string[];

  useSeo({
    title: `${cs.metaTitle.replace("{title}", title).replace("{type}", typeLabel.toLowerCase())} | Rafetov.com`,
    description,
    path,
    alternates: projectAlternates(p),
    image: `${SITE_ORIGIN}${liveShot(p.id)?.split("?")[0] ?? p.img}`,
    jsonLd: [
      {
        "@context": "https://schema.org",
        "@type": "CreativeWork",
        "@id": `${url}#work`,
        name: title,
        description,
        url,
        image: `${SITE_ORIGIN}${liveShot(p.id)?.split("?")[0] ?? p.img}`,
        creator: { "@id": `${SITE_ORIGIN}/#organization` },
        ...(p.href ? { sameAs: p.href } : {}),
        inLanguage: lang,
      },
      {
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Rafetov.com", item: `${SITE_ORIGIN}${withLang("/", lang)}` },
          { "@type": "ListItem", position: 2, name: s.projects, item: `${SITE_ORIGIN}${withLang(PROJECT_BASE[lang], lang)}` },
          { "@type": "ListItem", position: 3, name: title, item: url },
        ],
      },
    ],
  });

  /** При проект с реклама списъкът е сам преди рекламите, а отзивът и услугите остават след тях. */
  const includes = ads ? [] : included;
  /** Отзив и услуги една под друга: само когато списъкът вляво е достатъчно дълъг за двете. */
  const stacked = includes.length > 0 && (review ? includes.length >= 5 : services.length > 1);
  /** Една услуга до списъка: висока плочка, колкото него. */
  const tile = includes.length > 0 && !review && services.length === 1;

  return (
    <main className="prj-page bg-ink text-slate-200">
      {/* ── Заглавие и истинският сайт: на компютър сайтът е след бутоните, на телефон веднага след етикетите, преди текста ── */}
      <div className="flex flex-col">
      <header className="mx-auto w-full max-w-4xl px-5 pt-28 text-center sm:px-6 sm:pt-32">
        <nav aria-label="breadcrumb" className="flex items-center justify-center gap-2 text-[13px] text-slate-500">
          <RouterLink to={href("/")} className="rounded transition-colors hover:text-slate-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent-text">Rafetov.com</RouterLink>
          <span aria-hidden>/</span>
          <RouterLink to={href(PROJECT_BASE[lang])} className="rounded transition-colors hover:text-slate-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent-text">{s.projects}</RouterLink>
        </nav>
        <h1 className="balance mt-6 text-[clamp(2.2rem,7vw,4rem)] font-extrabold leading-[1.02] tracking-[-0.034em] text-white">{title}</h1>
        <ul className="mt-5 flex flex-wrap items-center justify-center gap-2">
          {facts.map((f) => (
            <li key={f} className="rounded-full border border-white/[0.09] bg-white/[0.03] px-3.5 py-1.5 text-[13px] font-medium text-slate-300">{f}</li>
          ))}
        </ul>
      </header>
      <Showcase project={p} title={title} host={host} />
      <div className="mx-auto w-full max-w-4xl px-5 pb-[72px] pt-7 text-center sm:order-1 sm:px-6 sm:pb-0 sm:pt-6">
        <p className="balance mx-auto max-w-[60ch] text-[16.5px] leading-[1.65] text-slate-400 sm:text-[17px]">{description}</p>
        <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <RouterLink to={brief} className={BTN}>
            {s.cta}
            <ArrowRight aria-hidden className="h-4 w-4" />
          </RouterLink>
          {p.href && (
            <a
              href={p.href}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-1.5 rounded text-[14.5px] font-medium text-slate-300 transition-colors hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent-text"
            >
              <span className="border-b border-white/20 pb-px group-hover:border-white/50">{cs.live}</span>
              <ArrowUpRight aria-hidden className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </a>
          )}
        </div>
      </div>
      </div>

      {detail && caseCopy && <CaseStudy detail={detail} copy={caseCopy} title={title} />}

      {/* Рекламата идва след това, което сме направили: след подробния вид или, когато го няма, след „Какво включва“ */}
      {ads && included.length > 0 && (
        <section className="mx-auto max-w-6xl px-5 pb-[72px] sm:px-6 sm:pb-28">
          <div className="grid gap-5 rounded-[22px] border border-white/[0.08] bg-ink-panel p-6 sm:p-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] lg:items-center lg:gap-16 lg:p-12">
            <h2 className="text-[clamp(1.35rem,3vw,2.1rem)] font-extrabold tracking-[-0.02em] text-white">{cs.includes}</h2>
            <ul className="flex flex-col divide-y divide-white/[0.07]">
              {included.map((item) => (
                <li key={item} className="flex items-center gap-3.5 py-3.5 text-[15.5px] leading-snug text-slate-200 lg:text-[16.5px]">
                  <Check aria-hidden strokeWidth={2.5} className="mt-0.5 h-4 w-4 shrink-0 self-start text-accent-text lg:mt-0 lg:self-center" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}
      {ads && <CaseAds ads={ads} title={title} />}

      {/* ── Какво включва · отзив · услуга ── */}
      <section className={`mx-auto grid max-w-6xl gap-4 px-5 pb-12 sm:gap-5 sm:px-6 sm:pb-28 ${includes.length === 0 ? "" : review ? "lg:grid-cols-2" : "lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)]"}`}>
        {includes.length > 0 && (
          <div className="flex flex-col rounded-[22px] border border-white/[0.08] bg-ink-panel p-6 sm:p-8">
            <h2 className="text-[clamp(1.35rem,3vw,1.7rem)] font-extrabold tracking-[-0.02em] text-white">{cs.includes}</h2>
            <ul className="mt-5 flex flex-1 flex-col divide-y divide-white/[0.07]">
              {includes.map((item) => (
                <li key={item} className="flex flex-1 items-center gap-3.5 py-3.5 text-[15.5px] leading-snug text-slate-200">
                  <Check aria-hidden strokeWidth={2.5} className="mt-0.5 h-4 w-4 shrink-0 self-start text-accent-text lg:mt-0 lg:self-center" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        )}
        {/* Двете колони свършват на една линия: при кратък списък отзивът е до него, а услугите минават отдолу */}
        {review && !stacked && <ClientReview review={review} label={cs.review} wide={includes.length === 0} />}
        <div className={stacked ? "flex flex-col gap-4 sm:gap-5" : `grid gap-4 sm:gap-5 ${services.length > 1 ? "lg:grid-cols-2" : ""} ${review ? "lg:col-span-full" : ""}`}>
          {review && stacked && <ClientReview review={review} label={cs.review} />}
          {services.map((service) => (
            <RouterLink
              key={service.id}
              to={href(servicePath(service, lang))}
              className={`group flex items-center gap-4 rounded-[22px] border border-white/[0.08] bg-ink-panel p-5 transition-colors hover:border-white/30 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-text sm:gap-6 sm:p-8 ${stacked ? "lg:flex-1" : ""} ${tile ? "lg:flex-col lg:items-start lg:justify-between" : ""}`}
            >
              <IconTile I={SERVICE_ICONS[service.id] ?? Globe} className={`sm:h-14 sm:w-14 ${tile ? "lg:h-[72px] lg:w-[72px]" : ""}`} />
              <span className={`min-w-0 flex-1 ${tile ? "lg:flex-none" : ""}`}>
                <span className={`block text-balance text-[clamp(1.25rem,2.6vw,1.5rem)] font-extrabold leading-tight tracking-[-0.02em] text-white ${tile ? "lg:text-[1.9rem]" : ""}`}>{servicesCopy[lang].items[service.key].name}</span>
                <span className="mt-0.5 flex items-center gap-2 text-[16px] font-bold leading-snug lg:mt-2 lg:leading-normal text-white">
                  {COMMON[lang].more}
                  <ArrowRight aria-hidden className="h-[18px] w-[18px] transition-transform duration-200 group-hover:translate-x-1" />
                </span>
              </span>
            </RouterLink>
          ))}
        </div>
      </section>

      {/* ── Един бутон ── */}
      <section className="mx-auto max-w-6xl px-5 pb-12 sm:px-6 sm:pb-28">
        <div className="rounded-[24px] border border-white/[0.08] bg-ink-panel px-6 py-10 text-center sm:px-10 sm:py-14">
          <h2 className="balance mx-auto max-w-[24ch] text-[clamp(1.6rem,4.4vw,2.4rem)] font-extrabold leading-[1.08] tracking-[-0.03em] text-white">{cs.cta}</h2>
          <p className="balance mx-auto mt-3 max-w-[48ch] text-[15.5px] leading-relaxed text-slate-400">{cs.ctaSub}</p>
          <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <RouterLink to={brief} className={BTN}>
              {s.cta}
              <ArrowRight aria-hidden className="h-4 w-4" />
            </RouterLink>
            <a
              href={whatsappHref(s.whatsappText.replace("{title}", title))}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-2 rounded text-[14.5px] font-medium text-slate-300 transition-colors hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent-text"
            >
              <WhatsAppIcon className="h-4 w-4 text-slate-400 group-hover:text-slate-200" />
              <span className="border-b border-white/20 pb-px group-hover:border-white/50">{s.whatsapp}</span>
            </a>
          </div>
        </div>
      </section>

      {/* ── Предишен / следващ ── */}
      <nav aria-label={s.projects} className="mx-auto grid max-w-6xl gap-3 px-5 sm:grid-cols-2 sm:px-6">
        {[{ x: prev, label: s.prev, dir: "prev" as const }, { x: next, label: s.next, dir: "next" as const }].map(({ x, label, dir }) => (
          <RouterLink
            key={dir}
            to={href(projectPath(x, lang))}
            className={`group flex items-center gap-4 rounded-[18px] border border-white/[0.08] p-3 pr-5 transition-colors hover:border-white/[0.16] hover:bg-white/[0.02] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-text ${dir === "next" ? "sm:flex-row-reverse sm:pl-5 sm:pr-3 sm:text-right" : ""}`}
          >
            <span className="aspect-[16/10] w-28 shrink-0 overflow-hidden rounded-xl border border-white/[0.06] bg-ink-raised sm:w-36">
              <img src={liveShot(x.id) ?? x.img} alt="" loading="lazy" decoding="async" className="h-full w-full object-cover object-top" />
            </span>
            <span className="min-w-0 flex-1">
              <span className={`flex items-center gap-1.5 text-[13px] text-slate-500 ${dir === "next" ? "sm:justify-end" : ""}`}>
                {dir === "prev" && <ArrowLeft aria-hidden className="h-3.5 w-3.5" />}
                {label}
                {dir === "next" && <ArrowRight aria-hidden className="h-3.5 w-3.5" />}
              </span>
              <span className="mt-1 block truncate text-[17px] font-bold tracking-[-0.01em] text-white">{t.work.titles?.[x.id] ?? x.title}</span>
            </span>
          </RouterLink>
        ))}
      </nav>

      {more.length > 0 && (
        <section className="mx-auto max-w-6xl px-5 pb-20 pt-[72px] sm:px-6 sm:pb-24 sm:pt-16">
          <div className="mb-6 flex items-center justify-between gap-4">
            <h2 className="text-[clamp(1.35rem,3vw,1.7rem)] font-extrabold tracking-[-0.02em] text-white">{cs.more}</h2>
            <RouterLink to={href(PROJECT_BASE[lang])} className="group inline-flex items-center gap-1.5 rounded text-[14px] font-semibold text-slate-300 transition-colors hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent-text">
              {cs.back}
              <ArrowRight aria-hidden className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </RouterLink>
          </div>
          <CardsGrid projects={more} />
        </section>
      )}
      {more.length === 0 && <div className="pb-20 sm:pb-24" />}

      <style>{`
        .prj-page .balance { text-wrap: balance; }
        .prj-page .ad-row { scrollbar-width: none; }
        .prj-page .ad-row::-webkit-scrollbar { display: none; }
        .prj-page ::selection { background: rgb(var(--accent)/.28); color: #fff; }
        /* Превъртане на записа: равномерно, с кратка пауза горе и долу, после обратно. Спира само с бутона. Разстоянието и времето идват от JS. */
        .shot-img { will-change: transform; }
        .shot.is-ready .shot-img { animation: shot-scroll var(--dur, 20s) linear infinite alternate; }
        .shot.is-paused .shot-img { animation-play-state: paused; }
        @keyframes shot-scroll { 0%, 4% { transform: translateY(0); } 96%, 100% { transform: translateY(calc(var(--dist, 0px) * -1)); } }
        @media (prefers-reduced-motion: reduce) {
          .shot.is-ready .shot-img { animation: none; }
          .shot { overflow-y: auto !important; }
        }
      `}</style>
    </main>
  );
}

/* ——— Разширено case study: задачата, какво направихме на сайта, админ панелът ——— */

const H2 = "balance text-[clamp(1.75rem,4.6vw,2.6rem)] font-extrabold leading-[1.06] tracking-[-0.03em] text-white";

function CaseStudy({ detail, copy, title }: { detail: CaseDetail; copy: CaseCopy; title: string }) {
  const { lang } = useLang();
  const s = projectPageCopy[lang];
  return (
    <>
      {/* Задачата */}
      <section className="mx-auto max-w-6xl px-5 pb-[72px] sm:px-6 sm:pb-28">
        <div className="grid gap-6 border-t border-white/[0.08] pt-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] lg:gap-16 lg:pt-14">
          <h2 className={H2}>{s.task}</h2>
          <p className="max-w-[58ch] text-[clamp(1.1rem,2.1vw,1.35rem)] leading-[1.55] text-slate-300" style={{ textWrap: "pretty" } as React.CSSProperties}>{copy.task}</p>
        </div>
      </section>

      {/* Преди и след (само при смяна на стар сайт) */}
      {detail.before && copy.before && (
        <section className="mx-auto max-w-6xl px-5 pb-[72px] sm:px-6 sm:pb-28">
          <h2 className={H2}>{s.before}</h2>
          <p className="mt-4 max-w-[60ch] text-[16px] leading-relaxed text-slate-400" style={{ textWrap: "pretty" } as React.CSSProperties}>{copy.before.intro}</p>
          <div className="mt-8 grid gap-10 sm:mt-14 lg:grid-cols-2 lg:gap-8">
            {([
              { label: s.beforeOld, host: detail.before.oldHost, img: detail.before.oldImg, list: s.beforeOldList, items: copy.before.old, isNew: false },
              { label: s.beforeNew, host: detail.before.newHost, img: detail.before.newImg, list: s.beforeNewList, items: copy.before.new, isNew: true },
            ]).map((c) => (
              <div key={c.host}>
                <figure className={`overflow-hidden rounded-[18px] border bg-ink-raised ${c.isNew ? `border-white/[0.14] ${SHADOW}` : "border-white/[0.08]"}`}>
                  <figcaption className="flex items-center gap-2.5 border-b border-white/[0.08] px-4 py-2.5 text-[13px]">
                    <span className={`rounded-full px-2.5 py-0.5 font-semibold ${c.isNew ? "bg-accent text-ink" : "bg-white/[0.08] text-slate-300"}`}>{c.label}</span>
                    <span className="truncate text-slate-400">{c.host}</span>
                  </figcaption>
                  <img src={c.img} alt={`${title}: ${c.label} · ${c.host}`} width={1200} height={750} loading="lazy" decoding="async" className={`block h-auto w-full ${c.isNew ? "" : "opacity-90"}`} />
                </figure>
                <h3 className="mt-7 text-[clamp(1.15rem,2.2vw,1.35rem)] font-extrabold tracking-[-0.02em] text-white">{c.list}</h3>
                <ul className="mt-3">
                  {c.items.map((m) => (
                    <li key={m} className={`flex items-start gap-3.5 border-b border-white/[0.07] py-3.5 text-[15.5px] leading-snug ${c.isNew ? "text-slate-200" : "text-slate-400"}`}>
                      {c.isNew ? (
                        <Check aria-hidden strokeWidth={2.5} className="mt-0.5 h-4 w-4 shrink-0 text-accent-text" />
                      ) : (
                        <X aria-hidden strokeWidth={2.5} className="mt-0.5 h-4 w-4 shrink-0 text-slate-500" />
                      )}
                      {m}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Какво направихме */}
      {copy.site.length > 0 && (
        <section className="mx-auto max-w-6xl px-5 pb-[72px] sm:px-6 sm:pb-28">
          <h2 className={H2}>{s.built}</h2>
          <div className="mt-8 space-y-14 sm:mt-14 sm:space-y-20">
            {copy.site.map((b, i) => (
              <article key={b.title} className="grid items-center gap-6 lg:grid-cols-12 lg:gap-12">
                <figure className={`overflow-hidden rounded-[18px] border border-white/[0.1] bg-ink-raised ${SHADOW} lg:col-span-7 ${i % 2 ? "lg:order-2" : ""}`}>
                  <img src={detail.site[i]} alt={`${title}: ${b.title}`} width={1200} loading="lazy" decoding="async" className="block h-auto w-full" />
                </figure>
                <div className="lg:col-span-5">
                  <h3 className="flex items-baseline gap-3 text-[clamp(1.3rem,2.6vw,1.6rem)] font-extrabold tracking-[-0.02em] text-white">
                    <span className="text-[0.62em] font-bold tabular-nums tracking-normal text-accent-text">{String(i + 1).padStart(2, "0")}</span>
                    <span>{b.title}</span>
                  </h3>
                  <p className="mt-3 max-w-[46ch] text-[16px] leading-relaxed text-slate-400">{b.text}</p>
                </div>
              </article>
            ))}
          </div>
        </section>
      )}
    </>
  );
}

const FB_BLUE = "#1877F2";
const IG_GRADIENT = "linear-gradient(45deg, #FEDA75, #FA7E1E 25%, #D62976 55%, #962FBF 80%, #4F5BD5)";

/** Френските „ ?“ и „ :“ не остават сами на нов ред. */
const tie = (text: string) => text.replace(/ ([?!:;»])/g, "\u00a0$1");

/**
 * Текстът над визията във Facebook: винаги точно два реда, отрязан на цяла дума като в самото приложение.
 * Така визиите на съседните карти са на една линия и няма празно място над тях.
 */
function AdText({ text, more }: { text: string; more: string }) {
  const box = useRef<HTMLSpanElement>(null);
  const [cut, setCut] = useState({ text, short: false });
  useEffect(() => {
    const el = box.current;
    if (!el) return;
    let width = 0;
    const fit = () => {
      width = el.clientWidth;
      if (!width) return;
      const line = parseFloat(getComputedStyle(el).lineHeight);
      const probe = document.createElement("span");
      probe.style.cssText = `position:absolute;visibility:hidden;left:0;top:0;display:block;width:${el.getBoundingClientRect().width}px`;
      el.appendChild(probe);
      const tail = `… ${more}`.replace(/ /g, "\u00a0");
      const lines = (t: string) => {
        probe.textContent = `${t} ${tail}`;
        return Math.round(probe.offsetHeight / line);
      };
      const words = text.split(" ");
      while (words.length > 1 && lines(words.join(" ")) > 2) {
        words.pop();
        // без увиснал предлог, тире или запетая пред многоточието
        while (words.length > 1 && words[words.length - 1].length < 3) words.pop();
      }
      const kept = words.length === text.split(" ").length ? text : words.join(" ").replace(/[,.:;–—]+$/, "");
      const short = lines(kept) < 2;
      probe.remove();
      setCut((was) => (was.text === kept && was.short === short ? was : { text: kept, short }));
    };
    const watch = new ResizeObserver(() => el.clientWidth !== width && fit());
    watch.observe(el);
    let live = true;
    void document.fonts?.ready.then(() => live && fit());
    return () => { live = false; watch.disconnect(); };
  }, [text, more]);
  return (
    <p className="px-3.5 pb-3 text-[13.5px] leading-snug text-slate-200">
      <span ref={box} className="ad-text relative block h-[2.75em] overflow-hidden">
        {cut.text}{cut.short ? <br /> : " "}<span className="whitespace-nowrap text-slate-500">… {more}</span>
      </span>
    </p>
  );
}

/** Обява, както я вижда човек във Facebook или Instagram: истинската визия, текст и бутон, без измислени харесвания. */
function AdPost({ ads, ad, alt, single = false }: { ads: ProjectAds; ad: AdCreative; alt: string; single?: boolean }) {
  const words = AD_WORDS[ads.lang];
  const post = "flex flex-1 flex-col overflow-hidden rounded-[18px] border border-white/[0.1] bg-ink shadow-[0_14px_30px_-20px_rgba(0,0,0,.28)]";
  const top = "flex min-h-[64px] items-center gap-2.5 px-3.5";
  const picture = (
    <span className="relative block">
      <img src={ad.img} alt={alt} width={800} height={1000} loading="lazy" decoding="async" className="block h-auto w-full" />
      {ad.video && <span aria-hidden className="absolute left-1/2 top-[81%] flex h-16 w-16 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2" style={{ background: "rgba(0,0,0,.55)", borderColor: "#fff", color: "#fff" }}><Play className="ml-1 h-7 w-7 fill-current" strokeWidth={0} /></span>}
    </span>
  );
  const avatar = <img src={ads.avatar} alt="" width={160} height={160} loading="lazy" decoding="async" className="h-9 w-9 rounded-full" />;
  const dots = <MoreHorizontal aria-hidden className="h-5 w-5 shrink-0 text-slate-500" />;
  const more = <span className="whitespace-nowrap text-slate-500">… {words.more}</span>;

  if (ad.on === "instagram")
    return (
      <div lang={ads.lang} className={post}>
        <div className={top}>
          <span className="shrink-0 rounded-full p-[2px]" style={{ background: IG_GRADIENT }}><span className="block rounded-full bg-ink p-[1.5px]">{avatar}</span></span>
          <span className="min-w-0 flex-1 leading-tight">
            <span className="block truncate text-[14px] font-bold tracking-[-0.01em] text-white">{ads.handle}</span>
            <span className="mt-0.5 block text-[12.5px] text-slate-500">{words.sponsored}</span>
          </span>
          {dots}
        </div>
        {picture}
        <p className="flex items-center justify-between gap-1 px-3.5 py-3 text-[14px] font-semibold" style={{ background: "#0095F6", color: "#fff" }}>
          {ads.cta}
          <ChevronRight aria-hidden className="h-[18px] w-[18px] shrink-0" />
        </p>
        <div aria-hidden className="flex items-center gap-3.5 px-3.5 pb-2.5 pt-3 text-white">
          <Heart className="h-6 w-6" strokeWidth={1.9} />
          <MessageCircle className="h-6 w-6 -scale-x-100" strokeWidth={1.9} />
          <Send className="h-[22px] w-[22px]" strokeWidth={1.9} />
          <Bookmark className="ml-auto h-6 w-6" strokeWidth={1.9} />
        </div>
        <p className="px-3.5 pb-4 text-[14px] leading-snug text-slate-200"><b className="font-bold text-white">{ads.handle}</b> {tie(ad.text)} {more}</p>
      </div>
    );

  return (
    <div lang={ads.lang} className={post}>
      <div className={top}>
        <span className="shrink-0">{avatar}</span>
        <span className="min-w-0 flex-1 leading-tight">
          <span className="block text-[14.5px] font-bold tracking-[-0.01em] text-white">{ads.name}</span>
          <span className="mt-0.5 flex items-center gap-1 whitespace-nowrap text-[12.5px] text-slate-500">{words.sponsored} · <Globe aria-hidden className="h-3 w-3" /></span>
        </span>
        {dots}
      </div>
      <AdText text={tie(ad.text)} more={words.more} />
      {picture}
      {/* Лентата под визията: както във Facebook, думите вляво и бутонът вдясно; в тесните карти на компютър бутонът е отдолу */}
      <div className={`flex flex-1 items-center gap-3 bg-ink-raised px-3.5 py-3 max-[389px]:flex-col max-[389px]:items-stretch ${single ? "" : "sm:flex-col sm:items-stretch"}`}>
        <span className="min-w-0 flex-1">
          <span className="block truncate text-[12.5px] text-slate-500">{ads.host}</span>
          <span className="mt-0.5 block text-[14.5px] font-bold leading-snug text-white">{tie(ad.headline)}</span>
        </span>
        <span className="shrink-0 whitespace-nowrap rounded-[8px] px-3 py-2 text-center text-[14px] font-semibold" style={{ background: "#D8DADF", color: "#050505" }}>{ads.cta}</span>
      </div>
      <div aria-hidden className="flex items-center justify-around py-3 text-slate-400">
        <ThumbsUp className="h-5 w-5" />
        <MessageCircle className="h-5 w-5" />
        <Forward className="h-[22px] w-[22px]" />
      </div>
    </div>
  );
}

function PlatformName({ on }: { on: AdCreative["on"] }) {
  return (
    <h3 className="flex items-center gap-3 text-[20px] font-extrabold tracking-[-0.02em] text-white sm:text-[22px]">
      {on === "facebook" ? (
        <FaFacebook aria-hidden className="h-8 w-8" style={{ color: FB_BLUE }} />
      ) : (
        <span aria-hidden className="inline-flex h-8 w-8 items-center justify-center rounded-[9px]" style={{ background: IG_GRADIENT, color: "#fff" }}><FaInstagram className="h-5 w-5" /></span>
      )}
      {on === "facebook" ? "Facebook" : "Instagram"}
    </h3>
  );
}

/** Ред с обяви. Телефон: едри карти, които се плъзгат настрани, а точките казват колко са и коя гледаш; от таблет нагоре е мрежа. */
function AdRow({ four, children }: { four: boolean; children: React.ReactNode[] }) {
  const [at, setAt] = useState(0);
  const onScroll = (e: React.UIEvent<HTMLUListElement>) => {
    const { scrollLeft, scrollWidth, clientWidth } = e.currentTarget;
    const room = scrollWidth - clientWidth;
    if (room > 0) setAt(Math.max(0, Math.min(children.length - 1, Math.round((scrollLeft / room) * (children.length - 1)))));
  };
  return (
    <>
      <ul onScroll={onScroll} className={`ad-row -mx-5 mt-5 flex flex-1 snap-x snap-mandatory scroll-px-5 gap-3.5 overflow-x-auto px-5 pb-1 sm:mx-0 sm:grid sm:grid-cols-2 sm:gap-x-5 sm:gap-y-7 sm:overflow-visible sm:p-0 ${four ? "lg:grid-cols-4" : ""}`}>
        {children}
      </ul>
      {children.length > 1 && (
        <div aria-hidden className="ad-dots mt-4 flex justify-center gap-2 sm:hidden">
          {children.map((_, i) => <span key={i} className="h-2 w-2 rounded-full transition-colors duration-200" style={{ background: i === at ? "#0A0A0A" : "#CFCFCB" }} />)}
        </div>
      )}
    </>
  );
}

/** Рекламите на проекта. Подредбата следва броя им: една обява до текста, четири в ред или по две на платформа. */
function CaseAds({ ads, title }: { ads: ProjectAds; title: string }) {
  const { lang } = useLang();
  const ui = ADS_UI[lang];
  const copy = ads.copy[lang];
  const { google } = ads;
  const profile = copy.profile;
  const platforms = (["facebook", "instagram"] as const).filter((on) => ads.creatives.some((ad) => ad.on === on));
  const single = ads.creatives.length === 1;
  const post = (ad: AdCreative, i: number) => <AdPost ads={ads} ad={ad} single={single} alt={`${title}: ${copy.captions[i]}, ${ad.on === "facebook" ? "Facebook" : "Instagram"}`} />;
  const card = "rounded-[22px] border border-white/[0.08] bg-ink-panel p-5 sm:p-8";
  const sample = "flex flex-1 flex-col justify-center rounded-[16px] border border-white/[0.08] bg-ink p-5 sm:p-6";
  const h3 = "text-[clamp(1.3rem,2.6vw,1.6rem)] font-extrabold tracking-[-0.02em] text-white";
  const intro = "mt-2 max-w-[46ch] text-[16px] leading-relaxed text-slate-400";
  const heading = (
    <>
      <h2 className={H2}>{single ? ui.one : ui.title}</h2>
      <p className="mt-4 max-w-[60ch] text-[16px] leading-relaxed text-slate-400" style={{ textWrap: "pretty" } as React.CSSProperties}>{copy.text}</p>
    </>
  );

  return (
    <section className="mx-auto max-w-6xl px-5 pb-[72px] sm:px-6 sm:pb-28">
      {single ? (
        <div className="grid gap-9 rounded-[22px] bg-ink-panel p-5 sm:p-10 lg:grid-cols-2 lg:items-center lg:gap-16 lg:p-14">
          <div>
            {heading}
            <div className="mt-7"><PlatformName on={ads.creatives[0].on} /></div>
          </div>
          <div className="mx-auto flex w-full max-w-[380px]">{post(ads.creatives[0], 0)}</div>
        </div>
      ) : (
        <>
          {heading}
          <div className={`mt-10 grid gap-12 sm:mt-14 lg:gap-8 ${platforms.length > 1 ? "lg:grid-cols-2" : ""}`}>
            {platforms.map((on) => (
              <div key={on} className="flex min-w-0 flex-col">
                <PlatformName on={on} />
                <AdRow four={platforms.length === 1}>
                  {ads.creatives.map((ad, i) => ad.on === on && (
                    <li key={ad.img} className="flex w-[78vw] max-w-[320px] shrink-0 snap-start flex-col sm:w-auto sm:max-w-none">
                      {post(ad, i)}
                      <p className="mt-3.5 text-center text-[14px] font-medium leading-snug text-slate-300 sm:text-[15px]">{copy.captions[i]}</p>
                    </li>
                  )).filter(Boolean)}
                </AdRow>
              </div>
            ))}
          </div>
        </>
      )}

      {google && copy.google && (
        <div className={`mt-12 grid gap-4 sm:mt-16 lg:gap-5 ${profile ? "lg:grid-cols-2" : ""}`}>
          <article className={`${card} ${profile ? "flex flex-col" : "grid gap-6 lg:grid-cols-2 lg:items-center lg:gap-12"}`}>
            <div>
              <h3 className={h3}>{ui.google}</h3>
              <p className={`${intro} ${profile ? "lg:min-h-[3.25em]" : ""}`}>{copy.google}</p>
            </div>
            <div className={`${sample} ${profile ? "mt-6" : ""}`}>
              <p lang={ads.lang} className="mb-5 flex items-center gap-3 rounded-full border border-white/[0.14] px-4 py-2.5 text-[14.5px] text-slate-200">
                <Search aria-hidden className="h-4 w-4 shrink-0 text-slate-500" />
                {google.query}
              </p>
              <p className="text-[13px] font-semibold text-slate-200">{ui.sponsored}</p>
              <p className="mt-2 flex items-center gap-2.5 text-[13.5px] text-slate-400"><GoogleG className="h-5 w-5 shrink-0" />{ads.host}</p>
              <p lang={ads.lang} className="mt-2.5 text-[18px] font-semibold leading-snug text-white">{tie(google.headline)}</p>
              <p lang={ads.lang} className="mt-1.5 text-[14.5px] leading-relaxed text-slate-400">{tie(google.line)}</p>
            </div>
          </article>
          {profile && (
            <article className={`${card} flex flex-col`}>
              <h3 className={h3}>{ui.profile}</h3>
              <p className={`${intro} lg:min-h-[3.25em]`}>{profile.text}</p>
              <div className={`${sample} mt-6`}>
                <p className="flex items-center gap-2.5 text-[20px] font-bold tracking-[-0.01em] text-white"><GoogleG className="h-5 w-5 shrink-0" />{ads.name}</p>
                <p lang={ads.lang} className="mt-1.5 text-[14.5px] text-slate-400">{ads.kind}</p>
                <ul className="mt-4 space-y-2.5 border-t border-white/[0.08] pt-4">
                  {profile.done.map((x) => (
                    <li key={x} className="flex items-start gap-3 text-[15px] leading-snug text-slate-200">
                      <Check aria-hidden strokeWidth={2.5} className="mt-0.5 h-4 w-4 shrink-0 text-accent-text" />
                      {x}
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          )}
        </div>
      )}
    </section>
  );
}

/** Отзивът на езика на клиента; когато страницата е на друг език, преводът е на един бутон (Джан, 27.12.2026). */
function ClientReview({ review, label, wide = false }: { review: Review; label: string; wide?: boolean }) {
  const { lang, t } = useLang();
  const [translated, setTranslated] = useState(false);
  const tr = review.lang === lang ? undefined : REVIEW_TRANSLATIONS[review.name]?.[lang];
  const shown = translated && tr ? tr.text : review.text;
  const rating = GOOGLE_REVIEWS.rating.toLocaleString(lang, { minimumFractionDigits: 1 });
  return (
    <figure className={`flex flex-col rounded-[22px] border border-white/[0.08] bg-ink-panel p-6 sm:p-8 ${wide ? "lg:col-span-full" : ""}`}>
      <div className="flex flex-wrap items-center gap-2">
        <GoogleG className="h-4 w-4 shrink-0" />
        <Stars />
        <span className="w-full text-[13px] text-slate-500 sm:ml-1 sm:w-auto">{label}</span>
      </div>
      <blockquote lang={translated && tr ? lang : review.lang} aria-live="polite" className="mt-4 whitespace-pre-line text-[15.5px] leading-[1.7] text-slate-300" style={{ textWrap: "pretty" } as React.CSSProperties}>
        {shown}
      </blockquote>
      {tr && (
        <button type="button" onClick={() => setTranslated((v) => !v)} className="mt-5 inline-flex h-11 items-center gap-2.5 self-start rounded-xl border border-white/25 px-4 text-[15px] font-bold text-white transition-colors hover:border-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-text">
          <Languages aria-hidden className="h-[18px] w-[18px]" />
          {translated ? t.reviews.showOriginal : t.reviews.showTranslation}
        </button>
      )}
      <div aria-hidden className="mt-5 flex-1" />
      <figcaption className="flex items-center justify-between gap-3 border-t border-white/[0.07] pt-4 text-[13px]">
        <span className="font-bold text-slate-100">{review.name}</span>
        <a href={googleReviewsUrl(lang)} target="_blank" rel="noopener noreferrer" className="shrink-0 rounded text-slate-500 transition-colors hover:text-slate-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent-text">
          {rating} · {t.reviews.count.replace("{n}", String(GOOGLE_REVIEWS.count))}
        </a>
      </figcaption>
    </figure>
  );
}

/* ——— Истинският сайт в браузър и телефон, превъртан бавно ——— */

function Showcase({ project: p, title, host }: { project: Project; title: string; host?: string }) {
  const { lang } = useLang();
  const s = projectPageCopy[lang];
  const desk = fullShot(p.id, "d");
  const still = liveShot(p.id) ?? p.img;
  const [paused, setPaused] = useState(false);

  return (
    <section aria-label={s.recording} className="mx-auto w-full max-w-[1060px] px-5 pt-7 sm:order-2 sm:px-6 sm:pb-28 sm:pt-16">
      <div className="mb-4 hidden items-center justify-between gap-3 sm:flex">
        <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-ink-panel px-3 py-1.5 text-[12px] font-semibold text-white">
          <i aria-hidden className="prj-dot h-1.5 w-1.5 rounded-full bg-accent" />
          {s.recording}
        </span>
        {desk && (
          <button
            type="button"
            onClick={() => setPaused((v) => !v)}
            aria-pressed={paused}
            className="inline-flex h-9 items-center gap-2 rounded-full border border-white/10 px-3.5 text-[13px] font-medium text-slate-300 transition-colors hover:border-white/25 hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent-text"
          >
            {paused ? <Play aria-hidden className="h-3.5 w-3.5" /> : <Pause aria-hidden className="h-3.5 w-3.5" />}
            {paused ? s.play : s.pause}
          </button>
        )}
      </div>

      <div className="shot-stage">
        {/* Браузър */}
        <div className={`w-full rounded-[14px] border border-line bg-fog p-[3px]`}>
          <div className="overflow-hidden rounded-[11px] bg-ink-raised">
            <div className="flex h-11 items-center gap-1.5 border-b border-white/[0.08] px-3.5 sm:h-9">
              <i aria-hidden className="h-2.5 w-2.5 rounded-full bg-white/[0.14]" />
              <i aria-hidden className="h-2.5 w-2.5 rounded-full bg-white/[0.14]" />
              <i aria-hidden className="h-2.5 w-2.5 rounded-full bg-white/[0.14]" />
              <span className="ml-3 flex h-6 min-w-0 max-w-[60%] flex-1 items-center gap-1.5 rounded-md bg-ink px-2.5 text-[11.5px] text-slate-400">
                <Lock aria-hidden className="h-3 w-3 shrink-0 text-slate-500" />
                <span className="truncate">{host ?? title}</span>
              </span>
              {desk && (
                <button
                  type="button"
                  onClick={() => setPaused((v) => !v)}
                  aria-label={paused ? s.play : s.pause}
                  className="-mr-3.5 ml-auto grid h-11 w-11 shrink-0 place-items-center text-white focus-visible:outline focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-accent-text sm:hidden"
                >
                  {paused ? <Play aria-hidden className="h-[18px] w-[18px]" /> : <Pause aria-hidden className="h-[18px] w-[18px]" />}
                </button>
              )}
            </div>
            {desk ? (
              <Scroller src={desk} width={1200} alt={title} paused={paused} className="aspect-[16/10]" />
            ) : (
              <img src={still} alt={title} width={1600} height={1000} className="block aspect-[16/10] h-auto w-full object-cover object-top" />
            )}
          </div>
        </div>

      </div>
      {desk && <p className="mt-6 hidden text-center text-[13px] text-slate-500 sm:block">{s.hint}</p>}
      <style>{`
        .prj-dot { animation: prj-pulse 2.4s ease-out infinite; }
        @keyframes prj-pulse { 0%, 100% { box-shadow: 0 0 0 0 rgb(var(--accent)/.4); } 50% { box-shadow: 0 0 0 5px rgb(var(--accent)/0); } }
        @media (prefers-reduced-motion: reduce) { .prj-dot { animation: none; } }
      `}</style>
    </section>
  );
}

/** Рамка с фиксирана пропорция; вътре цялата страница се превърта нагоре-надолу (CSS анимация, само докато се вижда). */
function Scroller({ src, width, alt, paused, className }: { src: string; width: number; alt: string; paused: boolean; className: string }) {
  const box = useRef<HTMLDivElement>(null);
  const img = useRef<HTMLImageElement>(null);
  const [ready, setReady] = useState(false);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const el = box.current;
    const pic = img.current;
    if (!el || !pic) return;
    const measure = () => {
      const dist = pic.offsetHeight - el.clientHeight;
      if (dist <= 8) return setReady(false);
      // Около 140 px в секунда на десктоп рамката (пропорционално за телефона), между 8 и 50 секунди за една посока.
      const speed = el.clientWidth * 0.15;
      el.style.setProperty("--dist", `${dist}px`);
      el.style.setProperty("--dur", `${Math.min(50, Math.max(8, dist / speed)).toFixed(1)}s`);
      setReady(true);
    };
    if (pic.complete && pic.naturalHeight) measure();
    pic.addEventListener("load", measure);
    const ro = typeof ResizeObserver !== "undefined" ? new ResizeObserver(measure) : undefined;
    ro?.observe(el);
    const io = typeof IntersectionObserver !== "undefined" ? new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { threshold: 0.05 }) : undefined;
    io?.observe(el);
    return () => {
      pic.removeEventListener("load", measure);
      ro?.disconnect();
      io?.disconnect();
    };
  }, [src]);

  return (
    <div ref={box} className={`shot relative overflow-hidden ${ready ? "is-ready" : ""} ${paused || !visible ? "is-paused" : ""} ${className}`}>
      <img ref={img} src={src} alt={alt} width={width} decoding="async" className="shot-img absolute left-0 top-0 block h-auto w-full" />
    </div>
  );
}
