import React, { Suspense, type ComponentType } from "react";
import { Routes, Route, useLocation } from "react-router-dom";
import Header from "./components/Header";
import Footer from "./components/Footer";
import FloatingContact from "./components/FloatingContact";
import MobileBar from "./components/MobileBar";
import ScrollManager from "./components/ScrollManager";
import { LanguageProvider, PREFIXED_LANGS, useLang, withLang, type Lang } from "./i18n";
import { useSeo } from "./hooks/useSeo";
import { organizationJsonLd, SITE_ORIGIN } from "./seo/head";
import { SERVICES, servicePath } from "./services";
import { servicesCopy } from "./i18n/sections/services";
import { ABOUT_BASE, PROJECT_BASE } from "./constants/projects";
import { AUDIT_BASE, PLANNER_BASE } from "./constants/tools";
import TrustedBy from "./components/TrustedBy";
import { BLOG_BASE } from "./blog";

export type Pages = {
  Hero: ComponentType;
  About: ComponentType;
  Services: ComponentType;
  Tools: ComponentType;
  Guarantees: ComponentType;
  Market: ComponentType;
  Portfolio: ComponentType;
  Reviews: ComponentType;
  BlogTeaser: ComponentType;
  Contact: ComponentType;
  PrivacyPolicy: ComponentType;
  LegalNotice: ComponentType;
  BlogIndex: ComponentType;
  BlogPost: ComponentType;
  ServicePage: ComponentType;
  ProjectPage: ComponentType;
  ProjectsIndex: ComponentType;
  AboutPage: ComponentType;
  Planner: ComponentType;
  SiteCheck: ComponentType;
  Builders: ComponentType;
  Stroiteli: ComponentType;
  NotFound: ComponentType;
};

const Loader = ({ small = false }: { small?: boolean }) => {
  const { t } = useLang();
  return (
    <div className={`flex items-center justify-center text-gray-500 ${small ? "min-h-[40vh]" : "min-h-screen"}`}>
      <span className="loader" aria-label={t.loader} />
    </div>
  );
};

function Home({ pages }: { pages: Pages }) {
  const { t, lang } = useLang();
  useSeo({
    title: t.meta.title,
    description: t.meta.description,
    path: "/",
    jsonLd: [
      organizationJsonLd(lang),
      {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: t.process.faq.map((f) => ({
          "@type": "Question",
          name: f.q,
          acceptedAnswer: { "@type": "Answer", text: f.a },
        })),
      },
      {
        "@context": "https://schema.org",
        "@type": "ItemList",
        itemListElement: SERVICES.map((s, i) => ({
          "@type": "ListItem",
          position: i + 1,
          item: {
            "@type": "Service",
            name: servicesCopy[lang].items[s.key].name,
            description: s.content[lang].metaDescription,
            url: `${SITE_ORIGIN}${withLang(servicePath(s, lang), lang)}`,
            provider: { "@id": `${SITE_ORIGIN}/#organization` },
          },
        })),
      },
    ],
  });
  const { Hero, Services, Tools, Market, Portfolio, Reviews, Contact } = pages;
  // Редът е „пътят“ от редизайна (2026-10): hero с чат → лога → 01 услуги → 02 безплатни инструменти →
  // 03 проекти → 04 отзиви → 05 процес и 06 въпроси → 07 запитване. Всяка глава започва с PathMark.
  return (
    <>
      <Hero />
      <TrustedBy />
      <Suspense fallback={<Loader small />}><Services /></Suspense>
      <Suspense fallback={<Loader small />}><Tools /></Suspense>
      <Suspense fallback={<Loader small />}><Market /></Suspense>
      <Suspense fallback={<Loader small />}><Reviews /></Suspense>
      <Suspense fallback={<Loader small />}><Portfolio /></Suspense>
      <Suspense fallback={<Loader small />}><Contact /></Suspense>
    </>
  );
}

/** /stroiteli (страницата за рекламата в Meta) има свой тесен хедър и футър, без лентата за контакт. */
const isStroiteli = (pathname: string) => /^\/stroiteli(\/|$)/.test(pathname);

function SiteHeader() {
  const { pathname } = useLocation();
  return isStroiteli(pathname) ? null : <Header />;
}

function SiteFooter() {
  const { pathname } = useLocation();
  return isStroiteli(pathname) ? null : <Footer />;
}

/** Място под лепкавата лента на телефон; на /stroiteli лента няма. */
function BottomSpacer() {
  const { pathname } = useLocation();
  if (isStroiteli(pathname)) return null;
  return <div aria-hidden className="lg:hidden" style={{ height: "calc(4.5rem + env(safe-area-inset-bottom, 0px))" }} />;
}

/** Общите бутони за контакт; страницата за строители има своя лепкава лента в нейния вид. */
function SiteContact() {
  const { pathname } = useLocation();
  if (pathname === "/stroitelstvo" || isStroiteli(pathname)) return null;
  return (
    <>
      <FloatingContact />
      <MobileBar />
    </>
  );
}

/** Едни и същи страници на "/", "/en" и "/de". */
const PREFIXES = ["", ...PREFIXED_LANGS.map((l) => `/${l}`)];

/**
 * Общата част на приложението. В браузъра се рендерира в BrowserRouter с lazy страници,
 * при build — в StaticRouter с eager страници (виж entry-server.tsx).
 */
export default function AppShell({
  pages,
  initialLang,
  children,
}: {
  pages: Pages;
  initialLang?: Lang;
  /** Само за браузъра (Analytics и др.). */
  children?: React.ReactNode;
}) {
  const { PrivacyPolicy, LegalNotice, BlogIndex, BlogPost, ServicePage, ProjectPage, ProjectsIndex, AboutPage, Planner, SiteCheck, Builders, Stroiteli, NotFound } = pages;
  return (
    <LanguageProvider initialLang={initialLang}>
      <ScrollManager />
      <SiteHeader />
      <Suspense fallback={<Loader />}>
        <Routes>
          {PREFIXES.map((p) => (
            <React.Fragment key={p || "bg"}>
              <Route path={`${p}/`} element={<Home pages={pages} />} />
              <Route path={`${p}/privacy`} element={<PrivacyPolicy />} />
              <Route path={`${p}/legal`} element={<LegalNotice />} />
              <Route path={`${p}${BLOG_BASE}`} element={<BlogIndex />} />
              <Route path={`${p}${BLOG_BASE}/:slug`} element={<BlogPost />} />
              <Route path={`${p}${PROJECT_BASE[(p ? p.slice(1) : "bg") as Lang]}`} element={<ProjectsIndex />} />
              <Route path={`${p}${PROJECT_BASE[(p ? p.slice(1) : "bg") as Lang]}/:slug`} element={<ProjectPage />} />
              <Route path={`${p}${ABOUT_BASE[(p ? p.slice(1) : "bg") as Lang]}`} element={<AboutPage />} />
              {/* Инструменти (фаза 2 на редизайна): планер на проект и безплатна проверка на сайт. */}
              <Route path={`${p}${PLANNER_BASE[(p ? p.slice(1) : "bg") as Lang]}`} element={<Planner />} />
              <Route path={`${p}${AUDIT_BASE[(p ? p.slice(1) : "bg") as Lang]}`} element={<SiteCheck />} />
              <Route path={`${p}/:base/:slug`} element={<ServicePage />} />
            </React.Fragment>
          ))}
          {/* Само на български: целта на линка в биото на видеата за строители. */}
          <Route path="/stroitelstvo" element={<Builders />} />
          {/* Страницата за рекламата в Meta (отделна от /stroitelstvo) и благодарността след формата. */}
          <Route path="/stroiteli" element={<Stroiteli />} />
          <Route path="/stroiteli/blagodarya" element={<Stroiteli />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </Suspense>
      <SiteFooter />
      <SiteContact />
      {/* Резервира мястото под лепкавата лента — иначе тя закрива дъното на всяка страница
          (вкл. бутона „Изпрати запитване“) и тапът попада в „Обади се“. */}
      <BottomSpacer />
      {children}
    </LanguageProvider>
  );
}
