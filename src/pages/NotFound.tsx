import { Link } from "react-router-dom";
import { Arrow, DARK, GHOST, H1, LEAD, WRAP } from "../components/ui";
import { PROJECT_BASE } from "../constants/projects";
import { useSeo } from "../hooks/useSeo";
import { useLang } from "../i18n";
import { HOME } from "../i18n/sections/home";

export default function NotFound() {
  const { t, href, lang } = useLang();
  useSeo({ title: `${t.blog.notFoundTitle} | Rafetov.com`, description: t.blog.notFoundText, path: "/404", noindex: true });
  return (
    <main className="bg-paper text-night">
      <section className={`${WRAP} flex min-h-[78vh] flex-col items-center justify-center pb-16 pt-[104px] text-center`}>
        <p className="text-[20px] font-bold text-mute">404</p>
        <h1 className={`${H1} mt-3`}>{t.blog.notFoundTitle}</h1>
        <p className={LEAD}>{t.blog.notFoundText}</p>
        <div className="mt-8 grid w-full gap-3 sm:flex sm:justify-center">
          <Link to={href("/")} className={DARK}>{t.blog.notFoundHome}<Arrow /></Link>
          <Link to={href(PROJECT_BASE[lang])} className={GHOST}>{HOME[lang].hero.cta2}</Link>
        </div>
      </section>
    </main>
  );
}
