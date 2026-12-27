import { Link } from "react-router-dom";
import { FaFacebook, FaInstagram, FaTiktok } from "react-icons/fa";
import { Phone } from "lucide-react";
import { BUSINESS, ROUTES, SOCIALS, VIBER_HREF, whatsappHref } from "../constants/business";
import { ABOUT_BASE, PROJECT_BASE } from "../constants/projects";
import { AUDIT_BASE } from "../constants/tools";
import { useLang } from "../i18n";
import { HOME } from "../i18n/sections/home";
import { auditCopy } from "../i18n/sections/audit";
import { BLOG_BASE } from "../blog";
import { SERVICES, servicePath } from "../services";
import LogoMark from "./LogoMark";
import ViberIcon from "./ViberIcon";
import WhatsAppIcon from "./WhatsAppIcon";

export default function Footer() {
  const { t, href, lang } = useLang();
  const c = HOME[lang];
  const cols = [
    { title: c.nav.services, links: [
      ...c.services.rows.map((r) => ({ l: r.name, to: href(servicePath(SERVICES.find((s) => s.key === r.key)!, lang)) })),
      ...(lang === "bg" ? [{ l: c.services.who.build, to: "/stroitelstvo" }] : []),
    ] },
    { title: c.footer.more, links: [
      { l: c.nav.work, to: href(PROJECT_BASE[lang]) },
      { l: t.header.links.about, to: href(ABOUT_BASE[lang]) },
      { l: c.nav.reviews, to: href("/#reviews") },
      { l: t.header.links.blog, to: href(BLOG_BASE) },
      { l: auditCopy[lang].nav, to: href(AUDIT_BASE[lang]) },
    ] },
  ];
  const btn = "flex h-[52px] items-center justify-center gap-2.5 rounded-xl border border-[#565654] px-4 text-[17px] font-semibold transition-colors hover:bg-paper hover:text-night";
  return (
    <footer className="border-t border-[#3a3a39] bg-night text-paper">
      <div className="mx-auto max-w-[1240px] px-5 pb-8 pt-12 sm:px-8 lg:pt-16">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-[1.2fr_1fr_.8fr_1.1fr] lg:gap-12">
          <div className="max-md:flex max-md:flex-col max-md:items-center max-md:text-center">
            <Link to={href("/")} className="inline-flex items-center gap-2.5"><LogoMark className="h-8 w-auto" /><span className="text-[21px] font-extrabold tracking-[0.06em]">RAFETOV</span></Link>
            <p className="mt-4 text-[17px] text-[#c4c4c1]">{c.footer.line}</p>
            <div className="mt-4 flex gap-1 md:-ml-2.5">
              {[{ l: "Instagram", u: SOCIALS.instagram, I: FaInstagram }, { l: "TikTok", u: SOCIALS.tiktok, I: FaTiktok }, { l: "Facebook", u: SOCIALS.facebook, I: FaFacebook }].map(({ l, u, I }) => (
                <a key={l} href={u} target="_blank" rel="noopener noreferrer" aria-label={l} className="flex h-11 w-11 items-center justify-center text-[#c4c4c1] hover:text-paper"><I className="h-[22px] w-[22px]" aria-hidden /></a>
              ))}
            </div>
          </div>
          <div className="contents max-md:grid max-md:grid-cols-2 max-md:gap-6">
            {cols.map((col) => (
              <div key={col.title}>
                <p className="text-[17px] font-bold">{col.title}</p>
                <ul className="mt-2.5">
                  {col.links.map((x) => <li key={x.to}><Link to={x.to} className="inline-block py-1.5 text-[16px] leading-snug text-[#c4c4c1] hover:text-paper hover:underline hover:underline-offset-4">{x.l}</Link></li>)}
                </ul>
              </div>
            ))}
          </div>
          <div>
            <p className="text-[17px] font-bold max-md:text-center">{c.nav.contact}</p>
            <div className="mt-4 grid grid-cols-2 gap-2.5">
              <a href={BUSINESS.phoneHref} className={`${btn} col-span-2`}><Phone className="h-[18px] w-[18px] fill-current" strokeWidth={0} aria-hidden />{BUSINESS.phone}</a>
              <a href={VIBER_HREF} target="_blank" rel="noopener noreferrer" className={btn}><ViberIcon />Viber</a>
              <a href={whatsappHref(t.whatsapp.text)} target="_blank" rel="noopener noreferrer" className={btn}><WhatsAppIcon />WhatsApp</a>
              <a href={`mailto:${BUSINESS.email}`} className="col-span-2 py-2 text-center text-[16px] text-[#c4c4c1] hover:text-paper hover:underline hover:underline-offset-4">{BUSINESS.email}</a>
            </div>
          </div>
        </div>
        <div className="mt-10 flex flex-col items-center gap-3 border-t border-[#3a3a39] pt-6 text-[15px] text-[#a3a3a0] md:flex-row md:justify-between">
          <p>&copy; {new Date().getFullYear()} Rafetov</p>
          <p className="flex flex-wrap justify-center gap-x-6 whitespace-nowrap max-sm:text-[14px]">
            <Link to={href(ROUTES.privacy)} className="py-1 hover:text-paper">{t.footer.privacy}</Link>
            <Link to={href(ROUTES.legal)} className="py-1 hover:text-paper">{t.footer.legal}</Link>
          </p>
        </div>
      </div>
    </footer>
  );
}
