import React, { Suspense, type ComponentType } from "react";
import { Routes, Route, useLocation } from "react-router-dom";
import Header from "./components/Header";
import Footer from "./components/Footer";
import MobileBar from "./components/MobileBar";
import ScrollManager from "./components/ScrollManager";
import { LanguageProvider, PREFIXED_LANGS, useLang, type Lang } from "./i18n";
import { ABOUT_BASE, PROJECT_BASE } from "./constants/projects";
import { AUDIT_BASE, PLANNER_BASE } from "./constants/tools";
import { BLOG_BASE } from "./blog";

export type Pages = {
  Home: ComponentType;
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

const Loader = () => {
  const { t } = useLang();
  return (
    <div className="flex min-h-screen items-center justify-center">
      <span className="loader" aria-label={t.loader} />
    </div>
  );
};

/** /stroiteli (за рекламата в Meta) има свой хедър и футър; /stroitelstvo ползва общите, но със своя лепкава лента. */
const isStroiteli = (pathname: string) => /^\/stroiteli(\/|$)/.test(pathname);
const isBuilders = (pathname: string) => pathname === "/stroitelstvo" || pathname === "/stroitelstvo/" || isStroiteli(pathname);

/** Място под лепкавата лента на телефон; на /stroiteli лента няма. */
function BottomSpacer() {
  const { pathname } = useLocation();
  if (isStroiteli(pathname)) return null;
  return <div aria-hidden className="lg:hidden" style={{ height: "calc(0rem + env(safe-area-inset-bottom, 0px))" }} />;
}

function SiteHeader() {
  const { pathname } = useLocation();
  return isStroiteli(pathname) ? null : <Header />;
}

function SiteFooter() {
  const { pathname } = useLocation();
  return isStroiteli(pathname) ? null : <Footer />;
}

/** Общите бутони за контакт; страницата за строители има своя лепкава лента в нейния вид. */
function SiteContact() {
  const { pathname } = useLocation();
  if (isBuilders(pathname)) return null;
  return (
    <>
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
  const { Home, PrivacyPolicy, LegalNotice, BlogIndex, BlogPost, ServicePage, ProjectPage, ProjectsIndex, AboutPage, Planner, SiteCheck, Builders, Stroiteli, NotFound } = pages;
  return (
    <LanguageProvider initialLang={initialLang}>
      <ScrollManager />
      <SiteHeader />
      <Suspense fallback={<Loader />}>
        <Routes>
          {PREFIXES.map((p) => (
            <React.Fragment key={p || "bg"}>
              <Route path={`${p}/`} element={<Home />} />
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
