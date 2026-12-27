/**
 * Страница за отделна услуга (/uslugi/<slug>, /en/services/<slug> …), в същия черно-бял вид като началната:
 * начало → цена и форма → познат проблем и решение → пътят на клиента → какво включва → проекти →
 * как работим → отзиви → въпроси → другите две услуги. Подредбата идва от Alpha Reiniging.
 */
import {
  CalendarClock, CalendarX, Check, CircleHelp, ClipboardList, Clock, CreditCard, Eye, FileText, Files, Hourglass, Images, Languages, MapPin, Megaphone, MessageCircle, MessagesSquare,
  Monitor, MonitorSmartphone, Package, PencilLine, Phone, ReceiptText, Rocket, Search, SearchX, ShoppingBag, ShoppingCart, Smartphone, Tag, ThumbsUp, Truck, Wrench, type LucideIcon,
} from "lucide-react";
import { FaFacebook, FaInstagram } from "react-icons/fa";
import { Link, Navigate, useParams } from "react-router-dom";
import { GoogleG, Stars } from "../components/GoogleRating";
import Journey from "../components/Journey";
import LeadForm from "../components/LeadForm";
import ReviewItem from "../components/ReviewItem";
import { Arrow, DARK, EndCta, FaqList, GHOST, H1, H2, IconTile, LEAD, ShotTrio, Steps, WRAP, useFormLink } from "../components/ui";
import { GOOGLE_REVIEWS, googleReviewsUrl } from "../constants/business";
import { PROJECT_BASE, branchPath, projectsFor, type Project } from "../constants/projects";
import { useSeo } from "../hooks/useSeo";
import { useLang, withLang } from "../i18n";
import { HOME } from "../i18n/sections/home";
import { servicePageCopy } from "../i18n/sections/servicePage";
import { servicesCopy } from "../i18n/sections/services";
import { SITE_ORIGIN } from "../seo/head";
import { SERVICES, findService, findServiceAnyLang, serviceAlternates, servicePath, type Service } from "../services";
import { COMMON, EXTRAS, type MainId } from "../services/extras";
import type { CountryCode } from "../i18n/types";
import NotFound from "./NotFound";
import { CardsGrid } from "./OnlinePresenceCTA";

/** Сайтовете в началото: различни от проектите по-долу на същата страница. */
const SHOTS: Partial<Record<Service["id"], [string, string, string]>> = {
  site: ["chef-resat-site", "emis-cleaning", "beca"],
  shop: ["vulcho", "zirve1", "printtopia"],
};
/** Услугите, които предлагаме активно; останалите страници остават на адресите си. */
const MAIN: Service["id"][] = ["site", "ads", "shop"];

const OTHER_ICONS: Record<MainId, LucideIcon> = { site: Monitor, ads: Megaphone, shop: ShoppingCart };
const FACTOR_ICONS: Record<MainId, LucideIcon[]> = { site: [Files, Languages, Images], ads: [Wrench, MapPin, Megaphone], shop: [Package, Truck, Languages] };
const PROBLEM_ICONS: Record<MainId, LucideIcon[]> = { site: [SearchX, Images, Smartphone], ads: [CalendarX, CircleHelp, Clock], shop: [MessagesSquare, Tag, Hourglass] };
const INCLUDE_ICONS: Record<MainId, LucideIcon[]> = {
  site: [Smartphone, Images, Phone, ClipboardList, Languages, Search],
  ads: [Megaphone, Images, Eye, ReceiptText],
  shop: [Smartphone, CreditCard, CalendarClock, Truck, PencilLine, Megaphone],
};
const STEP_ICONS: Record<MainId, LucideIcon[]> = {
  site: [MessageCircle, FileText, MonitorSmartphone, Rocket],
  ads: [MessageCircle, FileText, ThumbsUp, Rocket],
  shop: [MessageCircle, FileText, MonitorSmartphone, ShoppingBag],
};
/** Държава само където е сигурна. */
const REVIEWS_FOR: Record<MainId, { name: string; country?: CountryCode }[]> = {
  site: [{ name: "Alpha Reiniging", country: "BE" }, { name: "Богомил Ивайлов", country: "BG" }, { name: "Aptula Cholak", country: "DE" }],
  ads: [{ name: "Osman Toko", country: "BE" }, { name: "behlul kamber", country: "DE" }, { name: "Alpha Reiniging", country: "BE" }],
  shop: [{ name: "Plamen Chalakov", country: "BG" }, { name: "Neli Stefanova" }, { name: "Веселка Ангелова" }],
};

export default function ServicePage() {
  const { base = "", slug = "" } = useParams();
  const { lang } = useLang();
  const service = findService(lang, base, slug);
  if (!service) {
    const other = findServiceAnyLang(base, slug);
    if (other) return <Navigate to={withLang(servicePath(other.service, other.lang), other.lang)} replace />;
    return <NotFound />;
  }
  return <ServiceView key={service.id} service={service} />;
}

function ServiceView({ service }: { service: Service }) {
  const { lang, href } = useLang();
  const c = service.content[lang];
  const s = servicePageCopy[lang];
  const home = HOME[lang];
  const main = MAIN.includes(service.id);
  const mainId = main ? (service.id as MainId) : undefined;
  const x = mainId && EXTRAS[mainId][lang];
  const k = COMMON[lang];
  const toForm = useFormLink();
  const rating = GOOGLE_REVIEWS.rating.toLocaleString(lang, { minimumFractionDigits: 1 });
  const name = main ? c.title : servicesCopy[lang].items[service.key].name;
  const path = servicePath(service, lang);
  const url = `${SITE_ORIGIN}${withLang(path, lang)}`;
  const brief = href(`/?service=${service.key}#contact`);

  useSeo({
    title: c.metaTitle,
    description: c.metaDescription,
    path,
    alternates: serviceAlternates(service),
    jsonLd: [
      {
        "@context": "https://schema.org", "@type": "Service", "@id": `${url}#service`, name: c.title, description: c.metaDescription, serviceType: name,
        provider: { "@id": `${SITE_ORIGIN}/#organization` }, areaServed: ["BG", "DE", "AT", "CH", "GB", "BE", "NL", "FR", "ES", "NO"], url, inLanguage: lang,
      },
      { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: c.faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) },
      {
        "@context": "https://schema.org", "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Rafetov.com", item: `${SITE_ORIGIN}${withLang("/", lang)}` },
          { "@type": "ListItem", position: 2, name, item: url },
        ],
      },
    ],
  });

  const available = projectsFor(lang);
  const find = (ids: string[]) => ids.map((id) => available.find((p) => p.id === id)).filter((p): p is Project => !!p);
  const shots = SHOTS[service.id];
  const picked = service.id === "ads" ? find(["alpha-reiniging", "maremov", "creative-homes"]) : service.id === "site" ? find(["alpha-reiniging", "maremov", "gs-aluminium"]) : service.id === "shop" ? find(["arugen", "azteca-site", "szo"]) : service.projects ? find(service.projects) : service.tag ? available.filter((p) => p.tag === service.tag) : [];
  const projects = picked.slice(0, 3);
  // От страницата за магазини водим само към магазините (Джан, 26.12.2026).
  const isShop = service.id === "shop";
  const allProjects = href(isShop ? branchPath("shop", lang) : PROJECT_BASE[lang]);
  const visual = !!shots || service.id === "ads";
  const items = c.cases ?? c.includes.map((title) => ({ title, text: "" }));

  return (
    <main className="overflow-x-clip bg-paper text-night">
      <header className={`${WRAP} grid pb-14 pt-[104px] sm:pb-20 lg:pt-[132px] ${visual ? "lg:grid-cols-[1.02fr_1fr] lg:items-center lg:gap-14" : "max-w-[900px] text-center"}`}>
        <div className={visual ? "contents lg:block" : ""}>
          <div className={`order-1 ${visual ? "max-lg:text-center" : ""}`}>
            <h1 className={H1}>{c.title}</h1>
            <p className={`${LEAD} mx-auto ${visual ? "lg:mx-0" : ""}`}>{c.intro}</p>
          </div>
          <div className={`order-3 mt-7 ${visual ? "" : "sm:flex sm:flex-col sm:items-center"}`}>
            <p className={`text-pretty text-[19px] font-bold leading-snug ${visual ? "max-lg:text-center" : ""}`}>{main ? c.priceLine : home.services.rows[1].side}</p>
            <div className={`mt-5 grid gap-3 sm:flex ${visual ? "max-lg:sm:justify-center" : ""}`}>
              <Link to={brief} onClick={toForm} className={DARK}>{home.nav.cta}<Arrow /></Link>
              <Link to={allProjects} className={GHOST}>{isShop ? k.shops.see : home.hero.cta2}</Link>
            </div>
          </div>
        </div>
        {shots && <div className="order-2 mt-7 lg:mt-0"><ShotTrio ids={shots} eager /></div>}
        {service.id === "ads" && (
          <div className="order-2 mt-7 rounded-[24px] bg-night p-6 text-paper sm:p-10 lg:mt-0">
            <p className="text-pretty text-[18px] leading-snug text-[#c4c4c1]">{home.ads.sub}</p>
            <dl className="mt-4 divide-y divide-[#3a3a39]">
              {home.ads.results.map((r) => (
                <div key={r.who} className="flex items-center gap-5 py-5 last:pb-0">
                  <dt className="w-[104px] shrink-0 text-[60px] font-extrabold leading-[0.9] tracking-[-0.05em] sm:w-[150px] sm:text-[88px]">{r.n}</dt>
                  <dd><p className="text-[18px] font-bold leading-tight sm:text-[21px]">{r.unit}</p><p className="mt-1 text-[16px] leading-snug text-[#c4c4c1]">{r.who}</p></dd>
                </div>
              ))}
            </dl>
            <p className="mt-5 text-pretty text-[14px] leading-snug text-[#a3a3a0]">{home.ads.note}</p>
          </div>
        )}
      </header>

      {x && mainId && (
        <>
          {/* Цена и форма веднага след началото, както при Alpha */}
          <section id="contact" className="scroll-mt-16 bg-night py-14 text-paper sm:py-20">
            <div className={`${WRAP} grid lg:grid-cols-[1fr_1fr] lg:items-center lg:gap-16`}>
              <div className="contents lg:block">
                <div className="order-1">
                  <h2 className={H2}>{x.quote.h2}</h2>
                  <p className={`${LEAD} !text-[#c4c4c1]`}>{x.quote.text}</p>
                </div>
                <div className="order-3 mt-9 lg:mt-10">
                  <p className="text-[18px] font-bold">{x.quote.factorsTitle}</p>
                  <ul className="mt-5 grid gap-5">
                    {x.quote.factors.map((f, i) => (
                      <li key={f.t} className="flex items-center gap-4"><IconTile I={FACTOR_ICONS[mainId][i]} light /><p className="text-[17px] leading-[1.35] text-[#c4c4c1]"><b className="block text-[19px] font-bold text-paper">{f.t}</b>{f.d}</p></li>
                    ))}
                  </ul>
                </div>
              </div>
              <div className="order-2 mt-8 rounded-[20px] bg-paper p-5 text-night sm:p-8 lg:mt-0"><LeadForm initial={mainId} /></div>
            </div>
          </section>

          {/* Проблемът и решението */}
          <section className="py-14 sm:py-24">
            <div className={WRAP}>
              <h2 className={H2}>{k.problems}</h2>
              <ul className="mt-8 grid gap-3.5 sm:mt-12 md:grid-cols-3 md:gap-5">
                {x.problems.map((p, i) => (
                  <li key={p.t} className="flex flex-col overflow-hidden rounded-[20px] ring-1 ring-line">
                    <div className="flex flex-1 items-center gap-4 bg-fog p-5 md:flex-col md:items-start md:p-7">
                      <span aria-hidden className="flex h-12 w-12 shrink-0 items-center justify-center rounded-[13px] bg-paper ring-1 ring-line">{(() => { const I = PROBLEM_ICONS[mainId][i]; return <I className="h-6 w-6" strokeWidth={1.9} />; })()}</span>
                      <h3 className="text-pretty text-[19px] font-bold leading-[1.3] sm:text-[22px]">{p.t}</h3>
                    </div>
                    <p className="flex gap-3 p-5 text-pretty text-[17px] leading-[1.45] md:min-h-[128px] md:p-7 sm:text-[18px]"><span aria-hidden className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-night text-paper"><Check className="h-4 w-4" strokeWidth={3} /></span>{p.d}</p>
                  </li>
                ))}
              </ul>
              <Journey id={mainId} />
            </div>
          </section>
        </>
      )}

      {service.id === "ads" && (
        <section className="border-t border-line py-14 sm:py-20">
          <div className={WRAP}>
            <h2 className={H2}>{k.channels.h2}</h2>
            <ul className="mt-8 grid gap-3.5 sm:mt-10 md:grid-cols-2 md:gap-5">
              {[{ i: <GoogleG className="h-10 w-10" />, ...k.channels.google }, { i: <span className="flex gap-2.5"><FaFacebook className="h-10 w-10 text-[#1877F2]" /><FaInstagram className="h-10 w-10 text-[#D62976]" /></span>, ...k.channels.facebook }].map((x) => (
                <li key={x.t} className="rounded-[20px] p-6 ring-1 ring-line sm:p-9">
                  <span aria-hidden>{x.i}</span>
                  <h3 className="mt-5 text-balance text-[23px] font-extrabold leading-[1.15] tracking-[-0.02em] sm:text-[28px]">{x.t}</h3>
                  <p className="mt-2.5 text-pretty text-[17px] leading-[1.5] text-mute sm:text-[18px]">{x.d}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      <section className="bg-fog py-14 sm:py-20">
        <div className={WRAP}>
          <h2 className={H2}>{c.cases ? s.cases : s.includes}</h2>
          {mainId ? (
            <ul className={`mt-8 grid grid-cols-2 gap-3 sm:mt-10 sm:gap-5 ${items.length === 4 ? "lg:grid-cols-4" : "md:grid-cols-3"}`}>
              {items.map((x, i) => (
                <li key={x.title} className="rounded-[18px] bg-paper p-4 ring-1 ring-line sm:p-6">
                  <IconTile I={INCLUDE_ICONS[mainId][i]} />
                  <p className="mt-4 text-balance text-[17px] font-bold leading-[1.25] sm:text-[20px]">{x.title}</p>
                </li>
              ))}
            </ul>
          ) : (
            <ul className="mt-8 border-t-2 border-night sm:mt-10 md:grid md:grid-cols-2 md:gap-x-14">
              {items.map((x) => (
                <li key={x.title} className="flex gap-4 border-b border-[#cfcfcc] py-4 sm:py-5">
                  <Check className="mt-1 h-5 w-5 shrink-0" strokeWidth={2.75} aria-hidden />
                  <div>
                    <p className="text-pretty text-[18px] font-semibold leading-snug sm:text-[20px]">{x.title}</p>
                    {x.text && <p className="mt-1 text-pretty text-[17px] leading-[1.45] text-mute">{x.text}</p>}
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>
      </section>

      {projects.length > 0 && (
        <section className="py-14 sm:py-20">
          <div className={WRAP}>
            <h2 className={H2}>{s.projects}</h2>
            <div className="mt-8 sm:mt-10"><CardsGrid projects={projects} /></div>
            <Link to={allProjects} className={`${GHOST} mt-8`}>{isShop ? k.shops.all : home.work.all}<Arrow /></Link>
          </div>
        </section>
      )}

      {x && mainId && (
        <>
          <section className="bg-night py-14 text-paper sm:py-24">
            <div className={WRAP}>
              <h2 className={H2}>{k.process}</h2>
              <Steps steps={x.steps} icons={STEP_ICONS[mainId]} dark />
            </div>
          </section>
          <section className="py-14 sm:py-20">
            <div className={WRAP}>
              <div className="lg:flex lg:items-end lg:justify-between">
                <h2 className={H2}>{k.reviews}</h2>
                <a href={googleReviewsUrl(lang)} target="_blank" rel="noopener noreferrer" className="mt-4 inline-flex min-h-[44px] items-center gap-3 text-[19px] font-bold underline-offset-4 hover:underline"><GoogleG className="h-6 w-6" />{rating}<Stars className="h-[18px] w-[18px]" /></a>
              </div>
              <ul className="mt-7 border-t-2 border-night md:grid md:grid-cols-3 md:gap-x-12">
                {REVIEWS_FOR[mainId].map((r, i) => <ReviewItem key={r.name} {...r} className={i > 1 ? "max-md:hidden" : ""} />)}
              </ul>
            </div>
          </section>
        </>
      )}

      <section className={`${projects.length ? "border-t border-line" : ""} py-14 sm:py-20`}>
        <div className={`${WRAP} lg:grid lg:grid-cols-[1fr_1.5fr] lg:gap-16`}>
          <h2 className={`${H2} lg:sticky lg:top-32 lg:self-start`}>{s.faq}</h2>
          <FaqList items={c.faq} />
        </div>
        <nav aria-label={s.others} className={`${WRAP} mt-12`}>
          <p className="text-[18px] font-bold">{s.others}</p>
          <ul className="mt-4 grid gap-2.5 sm:grid-cols-2">
            {SERVICES.filter((x) => MAIN.includes(x.id) && x.id !== service.id).map((x) => (
              <li key={x.id}><Link to={href(servicePath(x, lang))} className="flex min-h-[60px] items-center justify-between gap-3 rounded-xl bg-fog px-5 text-[18px] font-semibold transition-colors hover:bg-night hover:text-paper"><span className="flex items-center gap-3.5">{(() => { const I = OTHER_ICONS[x.id as MainId]; return <I className="h-6 w-6 shrink-0" strokeWidth={1.9} aria-hidden />; })()}{x.content[lang].title}</span><Arrow /></Link></li>
            ))}
          </ul>
        </nav>
      </section>

      <EndCta to={brief} />
    </main>
  );
}
