/**
 * Страница на проект (/proekti/<id>, /en/projects/<id> …) в езика на началната страница.
 * Сърцето ѝ е истинският сайт на клиента: цялата страница, заснета от живия адрес, се превърта бавно
 * в рамка на браузър и до нея в телефон. Без генерирани картинки и без измислени резултати —
 * само какво включва сайтът, отзивът на клиента (ако има) и услугата, с която е направен.
 */
import { useEffect, useRef, useState } from "react";
import { Link as RouterLink, useParams } from "react-router-dom";
import { type LucideIcon, ArrowLeft, ArrowRight, ArrowUpRight, Bookmark, Check, ChevronRight, Globe, Heart, Languages, LayoutDashboard, Lock, Megaphone, MessageCircle, Monitor, MoreHorizontal, Pause, Play, QrCode, Search, Send, Share2, ShoppingCart, ThumbsUp, X } from "lucide-react";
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
  const includes = caseCopy ? [] : CASE_STUDIES[p.id]?.[lang].includes ?? [];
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

  return (
    <main className="prj-page bg-ink text-slate-200">
      {/* ── Заглавие ── */}
      <header className="mx-auto max-w-4xl px-5 pt-28 text-center sm:px-6 sm:pt-32">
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
        <p className="balance mx-auto mt-6 max-w-[60ch] text-[16.5px] leading-[1.65] text-slate-400 sm:text-[17px]">{description}</p>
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
      </header>

      {/* ── Истинският сайт ── */}
      <Showcase project={p} title={title} host={host} />

      {detail && caseCopy && <CaseStudy detail={detail} copy={caseCopy} title={title} />}

      {/* Рекламата: истинските визии, обявата в Google и профилът */}
      {ads && <CaseAds ads={ads} title={title} />}

      {/* ── Какво включва · отзив · услуга ── */}
      <section className={`mx-auto grid max-w-6xl gap-5 px-5 pb-20 sm:px-6 sm:pb-28 ${includes.length === 0 ? "" : review ? "lg:grid-cols-2" : "lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)] lg:items-start"}`}>
        {includes.length > 0 && (
          <div className="rounded-[22px] border border-white/[0.08] bg-ink-panel p-6 sm:p-8">
            <h2 className="text-[clamp(1.35rem,3vw,1.7rem)] font-extrabold tracking-[-0.02em] text-white">{cs.includes}</h2>
            <ul className="mt-5 divide-y divide-white/[0.07]">
              {includes.map((item) => (
                <li key={item} className="flex items-start gap-3.5 py-3.5 text-[15.5px] leading-snug text-slate-200">
                  <Check aria-hidden strokeWidth={2.5} className="mt-0.5 h-4 w-4 shrink-0 text-accent-text" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        )}
        <div className={services.length > 1 && includes.length === 0 ? "grid gap-5 lg:grid-cols-2" : "flex flex-col gap-5"}>
          {review && <ClientReview review={review} label={cs.review} />}
          {services.map((service) => (
            <RouterLink
              key={service.id}
              to={href(servicePath(service, lang))}
              className="group flex items-center gap-4 rounded-[22px] border border-white/[0.08] bg-ink-panel p-5 transition-colors hover:border-white/30 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-text sm:gap-6 sm:p-8"
            >
              <IconTile I={SERVICE_ICONS[service.id] ?? Globe} className="sm:h-14 sm:w-14" />
              <span className="min-w-0 flex-1">
                <span className="block text-balance text-[clamp(1.25rem,2.6vw,1.5rem)] font-extrabold leading-tight tracking-[-0.02em] text-white">{servicesCopy[lang].items[service.key].name}</span>
                <span className="mt-2 flex items-center gap-2 text-[16px] font-bold text-white">
                  {COMMON[lang].more}
                  <ArrowRight aria-hidden className="h-[18px] w-[18px] transition-transform duration-200 group-hover:translate-x-1" />
                </span>
              </span>
            </RouterLink>
          ))}
        </div>
      </section>

      {/* ── Един бутон ── */}
      <section className="mx-auto max-w-6xl px-5 pb-20 sm:px-6 sm:pb-28">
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
        <section className="mx-auto max-w-6xl px-5 pb-24 pt-16 sm:px-6">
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
      {more.length === 0 && <div className="pb-24" />}

      <style>{`
        .prj-page .balance { text-wrap: balance; }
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
      <section className="mx-auto max-w-6xl px-5 pb-20 sm:px-6 sm:pb-28">
        <div className="grid gap-6 border-t border-white/[0.08] pt-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] lg:gap-16 lg:pt-14">
          <h2 className={H2}>{s.task}</h2>
          <p className="max-w-[58ch] text-[clamp(1.1rem,2.1vw,1.35rem)] leading-[1.55] text-slate-300" style={{ textWrap: "pretty" } as React.CSSProperties}>{copy.task}</p>
        </div>
      </section>

      {/* Преди и след (само при смяна на стар сайт) */}
      {detail.before && copy.before && (
        <section className="mx-auto max-w-6xl px-5 pb-20 sm:px-6 sm:pb-28">
          <h2 className={H2}>{s.before}</h2>
          <p className="mt-4 max-w-[60ch] text-[16px] leading-relaxed text-slate-400" style={{ textWrap: "pretty" } as React.CSSProperties}>{copy.before.intro}</p>
          <div className="mt-10 grid gap-10 sm:mt-14 lg:grid-cols-2 lg:gap-8">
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
        <section className="mx-auto max-w-6xl px-5 pb-20 sm:px-6 sm:pb-28">
          <h2 className={H2}>{s.built}</h2>
          <div className="mt-10 space-y-14 sm:mt-14 sm:space-y-20">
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

/** Обява, както я вижда човек във Facebook или Instagram: истинската визия, текст и бутон, без измислени харесвания. */
function AdPost({ ads, ad, alt }: { ads: ProjectAds; ad: AdCreative; alt: string }) {
  const words = AD_WORDS[ads.lang];
  const post = "flex flex-1 flex-col overflow-hidden rounded-[14px] border border-white/[0.1] bg-ink shadow-[0_14px_30px_-20px_rgba(0,0,0,.28)] sm:rounded-[18px]";
  const picture = (
    <span className="relative block">
      <img src={ad.img} alt={alt} width={800} height={1000} loading="lazy" decoding="async" className="block h-auto w-full" />
      {ad.video && <span aria-hidden className="absolute left-1/2 top-[81%] flex h-16 w-16 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2" style={{ background: "rgba(0,0,0,.55)", borderColor: "#fff", color: "#fff" }}><Play className="ml-1 h-7 w-7 fill-current" strokeWidth={0} /></span>}
    </span>
  );
  const avatar = <img src={ads.avatar} alt="" width={160} height={160} loading="lazy" decoding="async" className="h-7 w-7 rounded-full sm:h-9 sm:w-9" />;

  if (ad.on === "instagram")
    return (
      <div lang={ads.lang} className={post}>
        <div className="flex min-h-[46px] items-center gap-1.5 p-2 sm:min-h-[66px] sm:gap-2.5 sm:px-3.5">
          <span className="shrink-0 rounded-full p-[2px]" style={{ background: IG_GRADIENT }}><span className="block rounded-full bg-ink p-[1.5px]">{avatar}</span></span>
          <span className="min-w-0 flex-1 leading-tight">
            <span className="block truncate text-[11.5px] font-bold tracking-[-0.01em] text-white sm:text-[13.5px]">{ads.handle}</span>
            <span className="mt-0.5 block text-[11px] text-slate-500 sm:text-[12.5px]">{words.sponsored}</span>
          </span>
          <MoreHorizontal aria-hidden className="hidden h-4 w-4 shrink-0 text-slate-500 sm:block" />
        </div>
        {picture}
        <p className="flex items-center justify-between gap-1 px-2.5 py-2.5 text-[12.5px] font-semibold sm:px-3.5 sm:py-3 sm:text-[14px]" style={{ background: "#0095F6", color: "#fff" }}>
          {ads.cta}
          <ChevronRight aria-hidden className="h-4 w-4 shrink-0" />
        </p>
        <div aria-hidden className="flex items-center gap-3 px-2.5 pb-2.5 pt-3 text-slate-200 sm:gap-3.5 sm:px-3.5">
          <Heart className="h-[19px] w-[19px] sm:h-[22px] sm:w-[22px]" />
          <MessageCircle className="h-[19px] w-[19px] -scale-x-100 sm:h-[22px] sm:w-[22px]" />
          <Send className="h-[18px] w-[18px] sm:h-[21px] sm:w-[21px]" />
          <Bookmark className="ml-auto h-[19px] w-[19px] sm:h-[22px] sm:w-[22px]" />
        </div>
        <p className="hidden px-3.5 pb-4 text-[13.5px] leading-snug text-slate-200 sm:block"><b className="font-bold text-white">{ads.handle}</b> {ad.text} <span className="whitespace-nowrap text-slate-500">… {words.more}</span></p>
      </div>
    );

  return (
    <div lang={ads.lang} className={post}>
      <div className="flex min-h-[46px] items-center gap-1.5 p-2 sm:min-h-[66px] sm:gap-2.5 sm:px-3.5">
        <span className="shrink-0">{avatar}</span>
        <span className="min-w-0 flex-1 leading-tight">
          <span className="block text-[12px] font-bold tracking-[-0.01em] text-white sm:text-[14px]">{ads.name}</span>
          <span className="mt-0.5 flex items-center gap-1 whitespace-nowrap text-[11px] text-slate-500 sm:text-[12.5px]">{words.sponsored} · <Globe aria-hidden className="h-3 w-3" /></span>
        </span>
        <MoreHorizontal aria-hidden className="hidden h-4 w-4 shrink-0 text-slate-500 sm:block" />
      </div>
      <p className="hidden px-3.5 pb-3 text-[13.5px] leading-snug text-slate-200 sm:block lg:min-h-[calc(4.125em+0.75rem)]">{ad.text} <span className="whitespace-nowrap text-slate-500">… {words.more}</span></p>
      {picture}
      <div className="flex flex-1 flex-col bg-ink-raised p-2.5 sm:p-3.5">
        <span className="truncate text-[11px] text-slate-500 sm:text-[12.5px]">{ads.host}</span>
        <span className="mb-3 mt-0.5 text-[13px] font-bold leading-snug text-white sm:text-[14.5px]">{ad.headline}</span>
        <span className="mt-auto rounded-[8px] px-2 py-2 text-center text-[12.5px] font-semibold sm:text-[14px]" style={{ background: "#D8DADF", color: "#050505" }}>{ads.cta}</span>
      </div>
      <div aria-hidden className="flex items-center justify-around py-2.5 text-slate-400 sm:py-3">
        <ThumbsUp className="h-[18px] w-[18px]" style={{ color: FB_BLUE }} />
        <MessageCircle className="h-[18px] w-[18px]" />
        <Share2 className="h-[18px] w-[18px]" />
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

/** Рекламите на проекта. Подредбата следва броя им: една обява до текста, четири в ред или по две на платформа. */
function CaseAds({ ads, title }: { ads: ProjectAds; title: string }) {
  const { lang } = useLang();
  const ui = ADS_UI[lang];
  const copy = ads.copy[lang];
  const { google } = ads;
  const profile = copy.profile;
  const platforms = (["facebook", "instagram"] as const).filter((on) => ads.creatives.some((ad) => ad.on === on));
  const single = ads.creatives.length === 1;
  const post = (ad: AdCreative, i: number) => <AdPost ads={ads} ad={ad} alt={`${title}: ${copy.captions[i]}, ${ad.on === "facebook" ? "Facebook" : "Instagram"}`} />;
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
    <section className="mx-auto max-w-6xl px-5 pb-20 sm:px-6 sm:pb-28">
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
              <div key={on} className="flex flex-col">
                <PlatformName on={on} />
                <ul className={`mt-5 grid flex-1 grid-cols-2 gap-x-3 gap-y-7 sm:gap-x-5 ${platforms.length > 1 ? "" : "lg:grid-cols-4"}`}>
                  {ads.creatives.map((ad, i) => ad.on === on && (
                    <li key={ad.img} className="flex flex-col">
                      {post(ad, i)}
                      <p className="mt-3.5 text-center text-[14px] font-medium leading-snug text-slate-300 sm:text-[15px]">{copy.captions[i]}</p>
                    </li>
                  ))}
                </ul>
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
              <p lang={ads.lang} className="mt-2.5 text-[18px] font-semibold leading-snug text-white">{google.headline}</p>
              <p lang={ads.lang} className="mt-1.5 text-[14.5px] leading-relaxed text-slate-400">{google.line}</p>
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
function ClientReview({ review, label }: { review: Review; label: string }) {
  const { lang, t } = useLang();
  const [translated, setTranslated] = useState(false);
  const tr = review.lang === lang ? undefined : REVIEW_TRANSLATIONS[review.name]?.[lang];
  const shown = translated && tr ? tr.text : review.text;
  const rating = GOOGLE_REVIEWS.rating.toLocaleString(lang, { minimumFractionDigits: 1 });
  return (
    <figure className="rounded-[22px] border border-white/[0.08] bg-ink-panel p-6 sm:p-8 lg:col-span-full">
      <div className="flex items-center gap-2">
        <GoogleG className="h-4 w-4 shrink-0" />
        <Stars />
        <span className="ml-1 text-[13px] text-slate-500">{label}</span>
      </div>
      <blockquote lang={translated && tr ? lang : review.lang} aria-live="polite" className="mt-4 whitespace-pre-line text-[15.5px] leading-[1.7] text-slate-300" style={{ textWrap: "pretty" } as React.CSSProperties}>
        {shown}
      </blockquote>
      {tr && (
        <button type="button" onClick={() => setTranslated((v) => !v)} className="mt-5 inline-flex h-11 items-center gap-2.5 rounded-xl border border-white/25 px-4 text-[15px] font-bold text-white transition-colors hover:border-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-text">
          <Languages aria-hidden className="h-[18px] w-[18px]" />
          {translated ? t.reviews.showOriginal : t.reviews.showTranslation}
        </button>
      )}
      <figcaption className="mt-5 flex items-center justify-between gap-3 border-t border-white/[0.07] pt-4 text-[13px]">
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
    <section aria-label={s.recording} className="mx-auto max-w-[1060px] px-5 pb-20 pt-14 sm:px-6 sm:pb-28 sm:pt-16">
      <div className="mb-4 flex items-center justify-between gap-3">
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
            <div className="flex h-9 items-center gap-1.5 border-b border-white/[0.08] px-3.5">
              <i aria-hidden className="h-2.5 w-2.5 rounded-full bg-white/[0.14]" />
              <i aria-hidden className="h-2.5 w-2.5 rounded-full bg-white/[0.14]" />
              <i aria-hidden className="h-2.5 w-2.5 rounded-full bg-white/[0.14]" />
              <span className="ml-3 flex h-6 min-w-0 max-w-[60%] flex-1 items-center gap-1.5 rounded-md bg-ink px-2.5 text-[11.5px] text-slate-400">
                <Lock aria-hidden className="h-3 w-3 shrink-0 text-slate-500" />
                <span className="truncate">{host ?? title}</span>
              </span>
            </div>
            {desk ? (
              <Scroller src={desk} width={1200} alt={title} paused={paused} className="aspect-[16/10]" />
            ) : (
              <img src={still} alt={title} width={1600} height={1000} className="block aspect-[16/10] h-auto w-full object-cover object-top" />
            )}
          </div>
        </div>

      </div>
      {desk && <p className="mt-6 text-center text-[13px] text-slate-500">{s.hint}</p>}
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
