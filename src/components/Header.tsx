import { useEffect, useRef, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { ChevronDown, Menu, Phone, X } from "lucide-react";
import { FaFacebook, FaInstagram, FaTiktok } from "react-icons/fa";
import { LANGS, LANG_META, setLangCookie, stripLang, useLang, withLang, type Lang } from "../i18n";
import { HOME } from "../i18n/sections/home";
import { BUSINESS, SOCIALS, VIBER_HREF, whatsappHref } from "../constants/business";
import { ABOUT_BASE, PROJECT_BASE } from "../constants/projects";
import { SERVICES, servicePath } from "../services";
import Flag from "./Flag";
import LogoMark from "./LogoMark";
import ViberIcon from "./ViberIcon";
import WhatsAppIcon from "./WhatsAppIcon";
import { useFormLink } from "./ui";

const SOCIAL = [
  { l: "Instagram", u: SOCIALS.instagram, I: FaInstagram },
  { l: "TikTok", u: SOCIALS.tiktok, I: FaTiktok },
  { l: "Facebook", u: SOCIALS.facebook, I: FaFacebook },
];

/** Бял хедър: лого, връзки, телефон и един черен бутон. На телефон — обаждане и меню на цял екран. */
export default function Header() {
  const { pathname, hash } = useLocation();
  const navigate = useNavigate();
  const { lang, t, href, alternates } = useLang();
  const n = HOME[lang].nav;
  const [open, setOpen] = useState(false);
  const [langOpen, setLangOpen] = useState(false);
  const langRef = useRef<HTMLDivElement>(null);

  const page = (id: string) => href(servicePath(SERVICES.find((x) => x.id === id)!, lang));
  const toForm = useFormLink();

  // `wide` се показват в лентата само на широк екран, `phone` само в мобилното меню; там са всички.
  const links = [
    { label: t.header.links.hero, to: href("/") },
    { label: n.work, to: href(PROJECT_BASE[lang]) },
    { label: n.sites, to: page("site") },
    { label: n.ads, to: page("ads") },
    { label: n.shops, to: page("shop") },
    { label: n.reviews, to: href("/#reviews"), wide: true },
    { label: n.faq, to: href("/#faq"), wide: true },
    { label: t.header.links.about, to: href(ABOUT_BASE[lang]), phone: true },
  ];

  const current = (to: string) => (to === pathname && !hash ? "page" as const : undefined);

  const switchLang = (next: Lang) => {
    setLangOpen(false);
    setOpen(false);
    if (next === lang) return;
    setLangCookie(next);
    // Същата страница с друг езиков префикс; страници със свой адрес на всеки език подават алтернативния път.
    const target = alternates[next] ?? (next === "nl" && stripLang(pathname).startsWith("/blog/") ? "/blog" : stripLang(pathname));
    navigate(withLang(target, next) + hash);
  };

  useEffect(() => {
    if (!langOpen) return;
    const close = (e: MouseEvent) => { if (!langRef.current?.contains(e.target as Node)) setLangOpen(false); };
    document.addEventListener("mousedown", close);
    return () => document.removeEventListener("mousedown", close);
  }, [langOpen]);

  useEffect(() => {
    if (!open) return;
    const key = (e: KeyboardEvent) => { if (e.key === "Escape") setOpen(false); };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", key);
    return () => { document.body.style.overflow = ""; window.removeEventListener("keydown", key); };
  }, [open]);

  const goHome = () => {
    setOpen(false);
    if (stripLang(pathname) === "/") window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-50 border-b border-line bg-paper text-night">
        <div className="mx-auto flex h-[68px] max-w-[1240px] items-center gap-6 px-5 sm:px-8 lg:h-[76px]">
          <Link to={href("/")} onClick={goHome} aria-label={t.header.links.hero} className="flex items-center gap-2.5">
            <LogoMark className="h-7 w-auto lg:h-8" />
            <span className="text-[19px] font-extrabold tracking-[0.06em] lg:text-[21px]">RAFETOV</span>
          </Link>

          <nav className="mx-auto hidden items-center gap-6 text-[17px] font-semibold lg:flex">
            {links.filter((l) => !l.phone).map((l) => <Link key={l.to} to={l.to} onClick={l.to === href("/") ? goHome : undefined} aria-current={current(l.to)} className={`whitespace-nowrap underline decoration-transparent decoration-2 aria-[current]:decoration-night underline-offset-[6px] transition-colors hover:decoration-night ${l.wide ? "max-xl:hidden" : ""}`}>{l.label}</Link>)}
          </nav>

          <div className="ml-auto flex items-center gap-2.5 lg:ml-0">
            <div ref={langRef} className="relative hidden lg:block">
              <button type="button" onClick={() => setLangOpen((o) => !o)} aria-label={t.header.langAria} aria-haspopup="listbox" aria-expanded={langOpen} className="flex h-11 items-center gap-1.5 rounded-xl px-2 hover:bg-fog">
                <Flag code={LANG_META[lang].flag} className="h-4 w-6 rounded-[2px] ring-1 ring-line" /><ChevronDown className="h-4 w-4" aria-hidden />
              </button>
              {langOpen && (
                <div role="listbox" className="absolute right-0 mt-2 rounded-xl border border-line bg-paper py-1.5 shadow-[0_16px_40px_-16px_rgba(0,0,0,.35)]">
                  {LANGS.map((code) => (
                    <button key={code} type="button" role="option" aria-selected={lang === code} lang={code} onClick={() => switchLang(code)} className={`flex w-full items-center gap-2.5 whitespace-nowrap px-4 py-2.5 text-[16px] hover:bg-fog ${lang === code ? "font-bold" : ""}`}>
                      <Flag code={LANG_META[code].flag} className="h-4 w-6 rounded-[2px] ring-1 ring-line" />{LANG_META[code].name}
                    </button>
                  ))}
                </div>
              )}
            </div>
            <a href={BUSINESS.phoneHref} aria-label={t.header.callAria} className="flex h-11 w-11 items-center justify-center rounded-full border-2 border-night transition-colors hover:bg-night hover:text-paper lg:h-12 lg:w-12">
              <Phone className="h-[19px] w-[19px] fill-current" strokeWidth={0} aria-hidden />
            </a>
            <Link to={href("/#contact")} onClick={toForm} className="hidden h-12 items-center whitespace-nowrap rounded-xl bg-night px-5 text-[17px] font-bold text-paper transition-colors hover:bg-[#2c2c2b] lg:inline-flex">{n.cta}</Link>
            <button type="button" onClick={() => setOpen((o) => !o)} aria-label={open ? n.close : n.menu} aria-expanded={open} className="flex h-11 w-11 items-center justify-center rounded-full bg-night text-paper lg:hidden">
              {open ? <X className="h-6 w-6" aria-hidden /> : <Menu className="h-6 w-6" aria-hidden />}
            </button>
          </div>
        </div>
      </header>

      {open && (
        <div role="dialog" aria-modal="true" aria-label={n.menu} className="fixed inset-0 z-40 overflow-y-auto bg-paper px-5 pb-8 pt-[84px] text-night lg:hidden">
          <nav className="flex min-h-full flex-col">
            <ul>
              {links.map((l) => (
                <li key={l.to} className="border-b border-line"><Link to={l.to} onClick={l.to === href("/") ? goHome : () => setOpen(false)} aria-current={current(l.to)} className="flex min-h-[58px] items-center text-[24px] font-bold tracking-[-0.01em]">{l.label}</Link></li>
              ))}
            </ul>
            <Link to={href("/#contact")} onClick={(e) => { setOpen(false); toForm(e); }} className="mt-6 flex h-14 items-center justify-center rounded-xl bg-night text-[18px] font-bold text-paper">{n.cta}</Link>
            <div className="mt-2.5 grid grid-cols-2 gap-2.5 text-[17px] font-semibold">
              <a href={VIBER_HREF} target="_blank" rel="noopener noreferrer" className="flex h-[52px] items-center justify-center gap-2 rounded-xl border border-[#c9c9c6]"><ViberIcon />Viber</a>
              <a href={whatsappHref(t.whatsapp.text)} target="_blank" rel="noopener noreferrer" className="flex h-[52px] items-center justify-center gap-2 rounded-xl border border-[#c9c9c6]"><WhatsAppIcon />WhatsApp</a>
            </div>
            <div className="mt-auto flex items-center justify-between pt-8">
              <div className="flex gap-1">
                {LANGS.map((code) => (
                  <button key={code} type="button" lang={code} aria-label={LANG_META[code].name} aria-pressed={lang === code} onClick={() => switchLang(code)} className={`flex h-11 w-11 items-center justify-center rounded-lg ${lang === code ? "ring-2 ring-inset ring-night" : ""}`}><Flag code={LANG_META[code].flag} className="h-[18px] w-[27px] rounded-[2px] ring-1 ring-line" /></button>
                ))}
              </div>
              <div className="flex">
                {SOCIAL.map(({ l, u, I }) => (
                  <a key={l} href={u} target="_blank" rel="noopener noreferrer" aria-label={l} className="flex h-11 w-11 items-center justify-center"><I className="h-[22px] w-[22px]" aria-hidden /></a>
                ))}
              </div>
            </div>
          </nav>
        </div>
      )}
    </>
  );
}
