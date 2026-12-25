import { useState } from "react";
import { REVIEWS } from "../constants/reviews";
import { useLang } from "../i18n";
import { HOME } from "../i18n/sections/home";
import type { CountryCode } from "../i18n/types";
import { REVIEW_TRANSLATIONS } from "../pages/reviewTranslations";
import Flag from "./Flag";

/** Един отзив от Google, дословно или в превод (отбелязан); дългите се отварят с бутон. */
export default function ReviewItem({ name, country, className = "" }: { name: string; country?: CountryCode; className?: string }) {
  const { lang, t } = useLang();
  const [open, setOpen] = useState(false);
  const c = HOME[lang].reviews;
  const r = REVIEWS.find((x) => x.name === name);
  if (!r) return null;
  const tr = r.lang === lang ? undefined : REVIEW_TRANSLATIONS[name]?.[lang];
  const highlight = tr?.highlight ?? r.highlight;
  const flat = (tr?.text ?? r.text).replace(/\n+/g, " ");
  const at = highlight ? flat.indexOf(highlight) : -1;
  const info = [country && t.countries[country], tr && c.translated].filter(Boolean).join(" · ");
  return (
    <li className={`flex flex-col border-b border-line py-7 ${className}`}>
      <blockquote className={`text-pretty text-[18px] leading-[1.5] ${open ? "" : "line-clamp-4 md:line-clamp-5"}`}>
        „{at >= 0 ? <>{flat.slice(0, at)}<strong className="font-bold">{highlight}</strong>{flat.slice(at + highlight!.length)}</> : flat}“
      </blockquote>
      {flat.length > 150 && <button type="button" onClick={() => setOpen((v) => !v)} aria-expanded={open} className="mt-1 min-h-[44px] self-start text-[16px] font-semibold underline underline-offset-4">{open ? c.less : c.more}</button>}
      <p className="mt-auto flex items-center gap-2.5 pt-2 text-[17px] font-bold">{country && <Flag code={country} className="h-[15px] w-[22px] shrink-0 rounded-[2px] ring-1 ring-line" />}{name === "behlul kamber" ? "Behlul Kamber" : name}<span className="font-normal text-mute">{info}</span></p>
    </li>
  );
}
