/**
 * Server entry за prerender при build (scripts/prerender.mjs).
 * Рендерира всяка страница до статичен HTML, за да я виждат Google и социалните мрежи
 * без да изпълняват JavaScript. В браузъра React заменя този HTML при зареждане.
 */
import { renderToString } from "react-dom/server";
import { StaticRouter } from "react-router-dom/server";
import AppShell, { type Pages } from "./AppShell";
import Home from "./pages/Home";
import PrivacyPolicy from "./pages/PrivacyPolicy";
import LegalNotice from "./pages/LegalNotice";
import BlogIndex from "./pages/BlogIndex";
import BlogPost from "./pages/BlogPost";
import ServicePage from "./pages/ServicePage";
import ProjectPage from "./pages/ProjectPage";
import ProjectsIndex from "./pages/ProjectsIndex";
import AboutPage from "./pages/AboutPage";
import Planner from "./pages/Planner";
import SiteCheck from "./pages/SiteCheck";
import Builders, { BUILDERS_PATH } from "./pages/Builders";
import Stroiteli, { STROITELI_PATH, STROITELI_THANKS_PATH } from "./pages/Stroiteli";
import NotFound from "./pages/NotFound";
import { SeoCollectorContext, headToHtml, type HeadData } from "./seo/head";
import { LANGS, langFromPath, withLang, type Lang } from "./i18n";
import { BLOG_BASE, POSTS, postAlternates, postPath } from "./blog";
import { SERVICES, serviceAlternates, servicePath } from "./services";
import { BUSINESS } from "./constants/business";
import { ABOUT_BASE, BRANCH_ORDER, PROJECT_BASE, branchAlternates, branchOf, branchPath, projectAlternates, projectPath, projectPagesFor, projectsFor } from "./constants/projects";
import { AUDIT_BASE, PLANNER_BASE } from "./constants/tools";

const pages: Pages = {
  Home,
  PrivacyPolicy, LegalNotice, BlogIndex, BlogPost, ServicePage, ProjectPage, ProjectsIndex, AboutPage, Planner, SiteCheck, Builders, Stroiteli, NotFound,
};

export type RouteEntry = {
  /** Пълен URL път с езиков префикс, напр. "/en/blog/…" */
  url: string;
  lang: Lang;
  /** Път без префикс */
  path: string;
  /** Пътища без префикс за всички езици (за hreflang в sitemap) */
  alternates: Partial<Record<Lang, string>>;
  lastmod: string;
  changefreq: "weekly" | "monthly" | "yearly";
  priority: number;
  /** false = пререндерира се, но не влиза в sitemap.xml (страници само за реклами). */
  sitemap?: false;
};

const LEGAL_LASTMOD = "2026-09-06";
const BUILD_DATE = new Date().toISOString().slice(0, 10);

/** Всички адреси, които се пререндерират и влизат в sitemap.xml. */
export function getRoutes(): RouteEntry[] {
  const same = (p: string) => ({ bg: p, en: p, de: p, nl: p });
  const out: RouteEntry[] = [];
  for (const lang of LANGS) {
    const home = lang === "bg" ? 1.0 : 0.9;
    out.push({ url: withLang("/", lang), lang, path: "/", alternates: same("/"), lastmod: BUILD_DATE, changefreq: "monthly", priority: home });
    for (const s of SERVICES) {
      const path = servicePath(s, lang);
      out.push({ url: withLang(path, lang), lang, path, alternates: serviceAlternates(s), lastmod: BUILD_DATE, changefreq: "monthly", priority: 0.9 });
    }
    out.push({ url: withLang(BLOG_BASE, lang), lang, path: BLOG_BASE, alternates: same(BLOG_BASE), lastmod: POSTS[0]?.date ?? BUILD_DATE, changefreq: "weekly", priority: 0.8 });
    for (const post of lang === "nl" ? [] : POSTS) {
      const path = postPath(post, lang);
      out.push({ url: withLang(path, lang), lang, path, alternates: postAlternates(post), lastmod: post.date, changefreq: "monthly", priority: 0.7 });
    }
    out.push({ url: withLang(PROJECT_BASE[lang], lang), lang, path: PROJECT_BASE[lang], alternates: { ...PROJECT_BASE }, lastmod: BUILD_DATE, changefreq: "monthly", priority: 0.8 });
    for (const b of BRANCH_ORDER) {
      if (!projectsFor(lang).some((p) => branchOf(p) === b)) continue;
      const path = branchPath(b, lang);
      out.push({ url: withLang(path, lang), lang, path, alternates: branchAlternates(b), lastmod: BUILD_DATE, changefreq: "monthly", priority: 0.7 });
    }
    for (const p of projectPagesFor(lang)) {
      const path = projectPath(p, lang);
      out.push({ url: withLang(path, lang), lang, path, alternates: projectAlternates(p), lastmod: BUILD_DATE, changefreq: "monthly", priority: 0.6 });
    }
    out.push({ url: withLang(ABOUT_BASE[lang], lang), lang, path: ABOUT_BASE[lang], alternates: { ...ABOUT_BASE }, lastmod: BUILD_DATE, changefreq: "yearly", priority: 0.5 });
    out.push({ url: withLang(PLANNER_BASE[lang], lang), lang, path: PLANNER_BASE[lang], alternates: { ...PLANNER_BASE }, lastmod: BUILD_DATE, changefreq: "monthly", priority: 0.8 });
    out.push({ url: withLang(AUDIT_BASE[lang], lang), lang, path: AUDIT_BASE[lang], alternates: { ...AUDIT_BASE }, lastmod: BUILD_DATE, changefreq: "monthly", priority: 0.8 });
    if (lang === "bg") out.push({ url: BUILDERS_PATH, lang, path: BUILDERS_PATH, alternates: { bg: BUILDERS_PATH }, lastmod: BUILD_DATE, changefreq: "monthly", priority: 0.8 });
    if (lang === "bg") {
      for (const p of [STROITELI_PATH, STROITELI_THANKS_PATH]) out.push({ url: p, lang, path: p, alternates: { bg: p }, lastmod: BUILD_DATE, changefreq: "monthly", priority: 0.1, sitemap: false });
    }
    out.push({ url: withLang("/privacy", lang), lang, path: "/privacy", alternates: same("/privacy"), lastmod: LEGAL_LASTMOD, changefreq: "yearly", priority: 0.3 });
    out.push({ url: withLang("/legal", lang), lang, path: "/legal", alternates: same("/legal"), lastmod: LEGAL_LASTMOD, changefreq: "yearly", priority: 0.3 });
  }
  return out;
}

export function render(url: string): { html: string; head: HeadData; headHtml: string } {
  const collector = { current: null as HeadData | null };
  const html = renderToString(
    <SeoCollectorContext.Provider value={collector}>
      <StaticRouter location={url}>
        <AppShell pages={pages} initialLang={langFromPath(url)} />
      </StaticRouter>
    </SeoCollectorContext.Provider>,
  );
  if (!collector.current) throw new Error(`No SEO data collected for ${url}`);
  return { html, head: collector.current, headHtml: headToHtml(collector.current) };
}

export { withLang, BUSINESS };
