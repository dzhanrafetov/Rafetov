import { useLang, withLang } from "../i18n";
import { useSeo } from "../hooks/useSeo";
import { SITE_ORIGIN } from "../seo/head";
import { PROJECT_BASE, branchAlternates, branchOf, branchPath, projectPath, projectsFor, type Branch } from "../constants/projects";
import { PROJECTS_COPY } from "../i18n/sections/projects";
import Gallery from "./OnlinePresenceCTA";

/**
 * Всички проекти на отделен адрес (/proekti, /en/projects …): същата галерия, разгъната по подразбиране.
 * С `branch` — само проектите от един бранш на неговия адрес (/proekti/stroitelstvo …), със свое заглавие и SEO.
 */
export default function ProjectsIndex({ branch }: { branch?: Branch }) {
  const { t, lang } = useLang();
  const bp = branch ? PROJECTS_COPY[lang].branchPage[branch] : undefined;
  const path = branch ? branchPath(branch, lang) : PROJECT_BASE[lang];
  const title = bp ? bp.title : t.work.indexTitle;
  const description = bp ? bp.description : t.work.indexDescription;
  const list = projectsFor(lang).filter((p) => !branch || branchOf(p) === branch);
  useSeo({
    title,
    description,
    path,
    alternates: branch ? branchAlternates(branch) : { bg: PROJECT_BASE.bg, en: PROJECT_BASE.en, de: PROJECT_BASE.de, nl: PROJECT_BASE.nl },
    jsonLd: {
      "@context": "https://schema.org",
      "@type": "CollectionPage",
      name: title,
      description,
      url: `${SITE_ORIGIN}${withLang(path, lang)}`,
      hasPart: list.map((p) => ({ "@type": "CreativeWork", name: t.work.titles?.[p.id] ?? p.title, url: `${SITE_ORIGIN}${withLang(projectPath(p, lang), lang)}` })),
      inLanguage: lang,
    },
  });
  return (
    <main className="text-slate-200" style={{ backgroundColor: "rgb(var(--ink))" }}>
      <Gallery page branch={branch} />
    </main>
  );
}
