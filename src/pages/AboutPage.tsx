import { Link } from "react-router-dom";
import { Arrow, DARK, EndCta, GHOST, H1, WRAP } from "../components/ui";
import { GOOGLE_REVIEWS } from "../constants/business";
import { ABOUT_BASE, PROJECT_BASE, projectsFor } from "../constants/projects";
import { useSeo } from "../hooks/useSeo";
import { useLang, withLang } from "../i18n";
import { HOME } from "../i18n/sections/home";
import { SITE_ORIGIN } from "../seo/head";

/** „За нас“: снимката на Джан, две изречения, три числа. Проектите, отзивите и въпросите са на началната страница. */
export default function AboutPage() {
  const { t, lang, href } = useLang();
  const c = HOME[lang];
  const path = ABOUT_BASE[lang];
  useSeo({
    title: t.about.pageTitle,
    description: t.about.pageDescription,
    path,
    alternates: { bg: ABOUT_BASE.bg, en: ABOUT_BASE.en, de: ABOUT_BASE.de, nl: ABOUT_BASE.nl },
    jsonLd: {
      "@context": "https://schema.org", "@type": "AboutPage", name: t.about.pageTitle, description: t.about.pageDescription,
      url: `${SITE_ORIGIN}${withLang(path, lang)}`, about: { "@id": `${SITE_ORIGIN}/#organization` }, inLanguage: lang,
    },
  });
  const all = projectsFor(lang);
  const facts = [
    [String(all.length), t.about.facts.projects],
    [String(new Set(all.map((p) => p.country)).size), t.about.facts.countries],
    [GOOGLE_REVIEWS.rating.toLocaleString(lang, { minimumFractionDigits: 1 }), c.hero.reviews.replace("{n}", String(GOOGLE_REVIEWS.count))],
  ];
  return (
    <main className="bg-paper text-night">
      <section className={`${WRAP} grid pb-16 pt-[104px] sm:pb-24 lg:grid-cols-[1fr_1.15fr] lg:gap-16 lg:pt-[132px]`}>
        <img src="/about/dzhan-bw.webp" alt={c.contact.photoAlt} width={900} height={1000} decoding="async" className="order-2 mt-7 aspect-[5/4] w-full rounded-[24px] object-cover object-[50%_20%] lg:order-none lg:row-span-2 lg:mt-0 lg:aspect-auto lg:h-full lg:min-h-[560px]" />
        <h1 className={`${H1} order-1 max-lg:text-center lg:order-none lg:self-end`}>{t.about.h2a} {t.about.h2b}</h1>
        <div className="order-3 mt-7 lg:order-none lg:mt-0">
          <div className="space-y-4 text-pretty text-[18px] leading-[1.55] text-mute sm:text-[20px] lg:mt-6"><p>{t.about.p1}</p><p>{t.about.p2}</p></div>
          <dl className="mt-8 grid grid-cols-3 border-t border-line pt-5">
            {facts.map(([n, l], i) => (
              <div key={l} className={`px-2 max-lg:text-center lg:px-0 ${i ? "border-l border-line lg:pl-6" : ""}`}>
                <dt className="text-[26px] font-extrabold leading-none tracking-[-0.02em] sm:text-[36px]">{n}</dt>
                <dd className="mt-1.5 text-balance text-[14px] leading-[1.25] text-mute sm:text-[16px]">{l}</dd>
              </div>
            ))}
          </dl>
          <div className="mt-8 grid gap-3 sm:flex">
            <Link to={href("/#contact")} className={DARK}>{c.nav.cta}<Arrow /></Link>
            <Link to={href(PROJECT_BASE[lang])} className={GHOST}>{c.hero.cta2}</Link>
          </div>
        </div>
      </section>
      <EndCta to={href("/#contact")} />
    </main>
  );
}
