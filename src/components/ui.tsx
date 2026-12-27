/** Общите части на новия черно-бял вид (2026-12): начало, услуги, „За нас“. */
import { ArrowRight, Check, Phone, Plus, type LucideIcon } from "lucide-react";
import type { MouseEvent } from "react";
import { Link, useNavigate } from "react-router-dom";
import { BUSINESS } from "../constants/business";
import { liveShot, projectPath, projectsFor, type Project } from "../constants/projects";
import { useLang } from "../i18n";
import Flag from "./Flag";
import { HOME } from "../i18n/sections/home";

export const WRAP = "mx-auto max-w-[1240px] px-5 sm:px-8";
export const H1 = "text-balance text-[clamp(2.1rem,9.3vw,4.6rem)] font-extrabold leading-[1] tracking-[-0.035em]";
export const H2 = "text-balance text-[clamp(2rem,8.4vw,3.5rem)] font-extrabold leading-[1.04] tracking-[-0.025em]";
export const LEAD = "mt-4 max-w-[46ch] text-pretty text-[18px] leading-[1.5] text-mute sm:text-[20px]";
const BTN = "inline-flex h-14 w-full items-center justify-center gap-2.5 rounded-xl px-4 text-center text-[16px] font-bold leading-tight min-[380px]:px-7 min-[380px]:text-[18px] transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 sm:w-auto";
export const DARK = `${BTN} bg-night text-paper hover:bg-[#2c2c2b] focus-visible:outline-night`;
export const LIGHT = `${BTN} bg-paper text-night hover:bg-[#dededc] focus-visible:outline-paper`;
export const GHOST = `${BTN} border-2 border-night text-night hover:bg-night hover:text-paper focus-visible:outline-night`;

/** Икона в плочка: черна по подразбиране, светла върху тъмен фон. */
export const IconTile = ({ I, light = false, className = "" }: { I: LucideIcon; light?: boolean; className?: string }) => (
  <span aria-hidden className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-[13px] ${light ? "bg-paper text-night" : "bg-night text-paper"} ${className}`}><I className="h-6 w-6" strokeWidth={1.9} /></span>
);

/** Бутон към формата: ако на страницата вече има форма, слиза до нея, вместо да праща на началната. */
export function useFormLink() {
  const navigate = useNavigate();
  return (e: MouseEvent) => {
    if (!document.getElementById("contact") || e.metaKey || e.ctrlKey) return;
    e.preventDefault();
    navigate({ hash: "#contact" });
  };
}

/** Стъпките „как работим“: икона, номер и един ред. */
export function Steps({ steps, icons, dark = false }: { steps: { t: string; d: string }[]; icons: LucideIcon[]; dark?: boolean }) {
  return (
    <ol className="mt-9 sm:mt-14 lg:grid lg:grid-cols-4 lg:gap-7">
      {steps.map((s, i) => (
        <li key={s.t} className="relative flex gap-5 pb-8 last:pb-0 lg:block lg:pb-0">
          {i < steps.length - 1 && <span aria-hidden className={`absolute bottom-0 left-[23px] top-12 w-0.5 lg:bottom-auto lg:left-12 lg:right-[-28px] lg:top-[23px] lg:h-0.5 lg:w-auto ${dark ? "bg-[#3a3a39]" : "bg-[#cfcfcc]"}`} />}
          <IconTile I={icons[i]} light={dark} className="relative" />
          <div className="pt-0.5 lg:pt-5">
            <h3 className="text-[22px] font-extrabold leading-tight tracking-[-0.015em]">{i + 1}. {s.t}</h3>
            <p className={`mt-1.5 max-w-[30ch] text-pretty text-[17px] leading-[1.45] ${dark ? "text-[#c4c4c1]" : "text-mute"}`}>{s.d}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}

/** Числата от рекламите върху тъмен фон: еднакви на началната и в страницата за строители. */
export function Results() {
  const { lang } = useLang();
  return (
    <dl className="mt-9 grid border-t border-[#3a3a39] sm:mt-14 md:grid-cols-2">
      {HOME[lang].ads.results.map((r, i) => (
        <div key={r.who} className={`flex items-center gap-5 border-b border-[#3a3a39] py-6 md:gap-9 md:border-b-0 md:py-9 ${i ? "md:border-l md:pl-12" : "md:pr-8"}`}>
          <dt className="w-[112px] shrink-0 text-[68px] font-extrabold leading-[0.9] tracking-[-0.05em] md:w-auto md:text-[112px] lg:text-[148px]">{r.n}</dt>
          <dd>
            <p className="text-balance text-[19px] font-bold leading-tight sm:text-[21px] lg:text-[24px]">{r.unit}</p>
            <p className="mt-1.5 text-[16px] leading-snug text-[#c4c4c1] lg:text-[18px]">{r.who}</p>
          </dd>
        </div>
      ))}
    </dl>
  );
}

/** „Познато ли ви е?“: проблемът с думите на клиента и какво правим ние. */
export function Problems({ items, icons }: { items: { t: string; d: string }[]; icons: LucideIcon[] }) {
  return (
    <ul className="mt-8 grid gap-3.5 sm:mt-12 md:grid-cols-3 md:gap-5">
      {items.map((p, i) => {
        const I = icons[i];
        return (
          <li key={p.t} className="flex flex-col overflow-hidden rounded-[20px] ring-1 ring-line">
            <div className="flex flex-1 items-center gap-4 bg-fog p-5 md:flex-col md:items-start md:p-7">
              <span aria-hidden className="flex h-12 w-12 shrink-0 items-center justify-center rounded-[13px] bg-paper ring-1 ring-line"><I className="h-6 w-6" strokeWidth={1.9} /></span>
              <h3 className="text-pretty text-[19px] font-bold leading-[1.3] sm:text-[22px]">{p.t}</h3>
            </div>
            <p className="flex gap-3 p-5 text-pretty text-[17px] leading-[1.45] md:min-h-[128px] md:p-7 sm:text-[18px]"><span aria-hidden className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-night text-paper"><Check className="h-4 w-4" strokeWidth={3} /></span>{p.d}</p>
          </li>
        );
      })}
    </ul>
  );
}

export const Arrow = () => <ArrowRight className="h-5 w-5 shrink-0" strokeWidth={2.25} aria-hidden />;

/** Истинският сайт, цял, без изрязване: кадрите са 1600×1000, затова и рамката е 16:10. */
export function SiteShot({ id, alt, className = "", eager = false }: { id: string; alt: string; className?: string; eager?: boolean }) {
  return (
    <span className={`block overflow-hidden rounded-[14px] bg-fog ring-1 ring-line sm:rounded-[18px] ${className}`}>
      <img src={liveShot(id)} alt={alt} width={1600} height={1000} loading={eager ? "eager" : "lazy"} decoding="async" className="block aspect-[16/10] w-full object-cover transition-transform duration-500 ease-out motion-safe:group-hover:scale-[1.015]" />
    </span>
  );
}

/** Един голям сайт и два по-малки под него; всеки води към страницата на проекта. */
export function ShotTrio({ ids, eager = false }: { ids: [string, string, string]; eager?: boolean }) {
  const { lang, href, t } = useLang();
  const items = ids.map((id) => projectsFor(lang).find((p) => p.id === id)).filter((p): p is Project => !!p);
  return (
    <div className="grid grid-cols-2 gap-x-3 gap-y-4 sm:gap-x-5 sm:gap-y-5">
      {items.map((p, i) => {
        const name = t.work.titles?.[p.id] ?? p.title;
        return (
          <Link key={p.id} to={href(projectPath(p, lang))} className={`group block ${i ? "" : "col-span-2"}`}>
            <SiteShot id={p.id} alt={name} eager={eager} />
            <span className="mt-2 flex items-center gap-2 text-[14px] leading-tight sm:mt-2.5 sm:text-[16px]">
              <Flag code={p.country!} className="h-[13px] w-[19px] shrink-0 rounded-[2px] ring-1 ring-line" />
              <span className="min-w-0 truncate"><b className="font-bold">{name}</b><span className={`text-mute ${i ? "max-sm:hidden" : ""}`}> · {t.countries[p.country!]}</span></span>
            </span>
          </Link>
        );
      })}
    </div>
  );
}

export function FaqList({ items }: { items: { q: string; a: string }[] }) {
  return (
    <div className="mt-8 border-t-2 border-night lg:mt-0">
      {items.map((f, i) => (
        <details key={f.q} open={i === 0} className="group border-b border-line">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-5 py-5 text-[19px] font-bold leading-snug sm:text-[21px] [&::-webkit-details-marker]:hidden">
            {f.q}<Plus className="h-6 w-6 shrink-0 transition-transform duration-200 group-open:rotate-45" aria-hidden />
          </summary>
          <p className="max-w-[60ch] pb-6 text-[17px] leading-[1.55] text-mute sm:text-[18px]">{f.a}</p>
        </details>
      ))}
    </div>
  );
}

/** Тъмен край на вътрешните страници: едно изречение, оферта и телефон. */
export function EndCta({ to }: { to: string }) {
  const { lang } = useLang();
  const c = HOME[lang];
  const toForm = useFormLink();
  return (
    <section className="bg-night py-14 text-paper sm:py-20">
      <div className={`${WRAP} lg:flex lg:items-end lg:justify-between lg:gap-12`}>
        <div>
          <h2 className={`${H2} max-w-[18ch]`}>{c.contact.h2}</h2>
          <p className={`${LEAD} !text-[#c4c4c1]`}>{c.contact.text}</p>
        </div>
        <div className="mt-7 grid shrink-0 gap-3 sm:flex lg:mt-0">
          <Link to={to} onClick={toForm} className={LIGHT}>{c.nav.cta}<Arrow /></Link>
          <a href={BUSINESS.phoneHref} className={`${BTN} border-2 border-[#565654] text-paper hover:bg-paper hover:text-night focus-visible:outline-paper`}><Phone className="h-5 w-5 fill-current" strokeWidth={0} aria-hidden />{BUSINESS.phone}</a>
        </div>
      </div>
    </section>
  );
}
