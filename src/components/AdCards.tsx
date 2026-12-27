/** Картите на рекламите, както ги вижда човек във Facebook и Instagram. Ползват се в проектите, в „Реклама“ и в страницата за строители. */
import { useEffect, useRef, useState } from "react";
import { Bookmark, ChevronRight, Forward, Globe, Heart, MessageCircle, MoreHorizontal, Play, Send, ThumbsUp } from "lucide-react";
import { FaFacebook, FaInstagram } from "react-icons/fa";
import { Link } from "react-router-dom";
import { AD_WORDS, findAd, type AdCreative, type AdPick, type ProjectAds } from "../constants/projectAds";
import { projectPath, projectsFor } from "../constants/projects";
import { useLang } from "../i18n";
import { HOME } from "../i18n/sections/home";
import Flag from "./Flag";

const FB_BLUE = "#1877F2";
const IG_GRADIENT = "linear-gradient(45deg, #FEDA75, #FA7E1E 25%, #D62976 55%, #962FBF 80%, #4F5BD5)";

/** Френските „ ?“ и „ :“ не остават сами на нов ред. */
export const tie = (text: string) => text.replace(/ ([?!:;»])/g, "\u00a0$1");

/**
 * Текстът над визията във Facebook: винаги точно два реда, отрязан на цяла дума като в самото приложение.
 * Така визиите на съседните карти са на една линия и няма празно място над тях.
 */
function AdText({ text, more }: { text: string; more: string }) {
  const box = useRef<HTMLSpanElement>(null);
  const [cut, setCut] = useState({ text, short: false });
  useEffect(() => {
    const el = box.current;
    if (!el) return;
    let width = 0;
    const fit = () => {
      width = el.clientWidth;
      if (!width) return;
      const line = parseFloat(getComputedStyle(el).lineHeight);
      const probe = document.createElement("span");
      probe.style.cssText = `position:absolute;visibility:hidden;left:0;top:0;display:block;width:${el.getBoundingClientRect().width}px`;
      el.appendChild(probe);
      const tail = `… ${more}`.replace(/ /g, "\u00a0");
      const lines = (t: string) => {
        probe.textContent = `${t} ${tail}`;
        return Math.round(probe.offsetHeight / line);
      };
      const words = text.split(" ");
      while (words.length > 1 && lines(words.join(" ")) > 2) {
        words.pop();
        // без увиснал предлог, тире или запетая пред многоточието
        while (words.length > 1 && words[words.length - 1].length < 3) words.pop();
      }
      const kept = words.length === text.split(" ").length ? text : words.join(" ").replace(/[,.:;–—]+$/, "");
      const short = lines(kept) < 2;
      probe.remove();
      setCut((was) => (was.text === kept && was.short === short ? was : { text: kept, short }));
    };
    const watch = new ResizeObserver(() => el.clientWidth !== width && fit());
    watch.observe(el);
    let live = true;
    void document.fonts?.ready.then(() => live && fit());
    return () => { live = false; watch.disconnect(); };
  }, [text, more]);
  return (
    <p className="px-3.5 pb-3 text-[13.5px] leading-snug text-slate-200">
      <span ref={box} className="ad-text relative block h-[2.75em] overflow-hidden">
        {cut.text}{cut.short ? <br /> : " "}<span className="whitespace-nowrap text-slate-500">… {more}</span>
      </span>
    </p>
  );
}

/** Обява, както я вижда човек във Facebook или Instagram: истинската визия, текст и бутон, без измислени харесвания. */
export function AdPost({ ads, ad, alt, single = false }: { ads: ProjectAds; ad: AdCreative; alt: string; single?: boolean }) {
  const words = AD_WORDS[ads.lang];
  const post = "flex flex-1 flex-col overflow-hidden rounded-[18px] border border-white/[0.1] bg-ink shadow-[0_14px_30px_-20px_rgba(0,0,0,.28)]";
  const top = "flex min-h-[64px] items-center gap-2.5 px-3.5";
  const picture = (
    <span className="relative block">
      <img src={ad.img} alt={alt} width={800} height={1000} loading="lazy" decoding="async" className="block h-auto w-full" />
      {ad.video && <span aria-hidden className="absolute left-1/2 top-[81%] flex h-16 w-16 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2" style={{ background: "rgba(0,0,0,.55)", borderColor: "#fff", color: "#fff" }}><Play className="ml-1 h-7 w-7 fill-current" strokeWidth={0} /></span>}
    </span>
  );
  const avatar = <img src={ads.avatar} alt="" width={160} height={160} loading="lazy" decoding="async" className="h-9 w-9 rounded-full" />;
  const dots = <MoreHorizontal aria-hidden className="h-5 w-5 shrink-0 text-slate-500" />;
  const more = <span className="whitespace-nowrap text-slate-500">… {words.more}</span>;

  if (ad.on === "instagram")
    return (
      <div lang={ads.lang} className={post}>
        <div className={top}>
          <span className="shrink-0 rounded-full p-[2px]" style={{ background: IG_GRADIENT }}><span className="block rounded-full bg-ink p-[1.5px]">{avatar}</span></span>
          <span className="min-w-0 flex-1 leading-tight">
            <span className="block truncate text-[14px] font-bold tracking-[-0.01em] text-white">{ads.handle}</span>
            <span className="mt-0.5 block text-[12.5px] text-slate-500">{words.sponsored}</span>
          </span>
          {dots}
        </div>
        {picture}
        <p className="flex items-center justify-between gap-1 px-3.5 py-3 text-[14px] font-semibold" style={{ background: "#0095F6", color: "#fff" }}>
          {ads.cta}
          <ChevronRight aria-hidden className="h-[18px] w-[18px] shrink-0" />
        </p>
        <div aria-hidden className="flex items-center gap-3.5 px-3.5 pb-2.5 pt-3 text-white">
          <Heart className="h-6 w-6" strokeWidth={1.9} />
          <MessageCircle className="h-6 w-6 -scale-x-100" strokeWidth={1.9} />
          <Send className="h-[22px] w-[22px]" strokeWidth={1.9} />
          <Bookmark className="ml-auto h-6 w-6" strokeWidth={1.9} />
        </div>
        <p className="px-3.5 pb-4 text-[14px] leading-snug text-slate-200"><b className="font-bold text-white">{ads.handle}</b> {tie(ad.text)} {more}</p>
      </div>
    );

  return (
    <div lang={ads.lang} className={post}>
      <div className={top}>
        <span className="shrink-0">{avatar}</span>
        <span className="min-w-0 flex-1 leading-tight">
          <span className="block text-[14.5px] font-bold tracking-[-0.01em] text-white">{ads.name}</span>
          <span className="mt-0.5 flex items-center gap-1 whitespace-nowrap text-[12.5px] text-slate-500">{words.sponsored} · <Globe aria-hidden className="h-3 w-3" /></span>
        </span>
        {dots}
      </div>
      <AdText text={tie(ad.text)} more={words.more} />
      {picture}
      {/* Лентата под визията: както във Facebook, думите вляво и бутонът вдясно; в тесните карти на компютър бутонът е отдолу */}
      <div className={`flex flex-1 items-center gap-3 bg-ink-raised px-3.5 py-3 max-[389px]:flex-col max-[389px]:items-stretch ${single ? "" : "sm:flex-col sm:items-stretch"}`}>
        <span className="min-w-0 flex-1">
          <span className="block truncate text-[12.5px] text-slate-500">{ads.host}</span>
          <span className="mt-0.5 block text-[14.5px] font-bold leading-snug text-white">{tie(ad.headline)}</span>
        </span>
        <span className="shrink-0 whitespace-nowrap rounded-[8px] px-3 py-2 text-center text-[14px] font-semibold" style={{ background: "#D8DADF", color: "#050505" }}>{ads.cta}</span>
      </div>
      <div aria-hidden className="flex items-center justify-around py-3 text-slate-400">
        <ThumbsUp className="h-5 w-5" />
        <MessageCircle className="h-5 w-5" />
        <Forward className="h-[22px] w-[22px]" />
      </div>
    </div>
  );
}

export function PlatformName({ on }: { on: AdCreative["on"] }) {
  return (
    <h3 className="flex items-center gap-3 text-[20px] font-extrabold tracking-[-0.02em] text-white sm:text-[22px]">
      {on === "facebook" ? (
        <FaFacebook aria-hidden className="h-8 w-8" style={{ color: FB_BLUE }} />
      ) : (
        <span aria-hidden className="inline-flex h-8 w-8 items-center justify-center rounded-[9px]" style={{ background: IG_GRADIENT, color: "#fff" }}><FaInstagram className="h-5 w-5" /></span>
      )}
      {on === "facebook" ? "Facebook" : "Instagram"}
    </h3>
  );
}

/** Ред с обяви. Телефон: едри карти, които се плъзгат настрани, а точките казват колко са и коя гледаш; от таблет нагоре е мрежа. */
export function AdRow({ four, children }: { four: boolean; children: React.ReactNode[] }) {
  const [at, setAt] = useState(0);
  const onScroll = (e: React.UIEvent<HTMLUListElement>) => {
    const { scrollLeft, scrollWidth, clientWidth } = e.currentTarget;
    const room = scrollWidth - clientWidth;
    if (room > 0) setAt(Math.max(0, Math.min(children.length - 1, Math.round((scrollLeft / room) * (children.length - 1)))));
  };
  return (
    <>
      <ul onScroll={onScroll} className={`ad-row [scrollbar-width:none] [&::-webkit-scrollbar]:hidden -mx-5 mt-5 flex flex-1 snap-x snap-mandatory scroll-px-5 gap-3.5 overflow-x-auto px-5 pb-1 sm:mx-0 sm:grid sm:grid-cols-2 sm:gap-x-5 sm:gap-y-7 sm:overflow-visible sm:p-0 ${four ? "lg:grid-cols-4" : ""}`}>
        {children}
      </ul>
      {children.length > 1 && (
        <div aria-hidden className="ad-dots mt-4 flex justify-center gap-2 sm:hidden">
          {children.map((_, i) => <span key={i} className="h-2 w-2 rounded-full transition-colors duration-200" style={{ background: i === at ? "#0A0A0A" : "#CFCFCB" }} />)}
        </div>
      )}
    </>
  );
}

/** По една истинска обява на клиент; под нея са името и връзката към проекта. */
export function AdPicks({ ids }: { ids: AdPick[] }) {
  const { lang, href, t } = useLang();
  const all = projectsFor(lang);
  return (
    <div className="mt-8 sm:mt-12 [&>ul]:mt-0">
    <AdRow four>
      {ids.flatMap((pick) => {
        const p = all.find((x) => x.id === pick[0]);
        if (!p) return [];
        const { ads, ad } = findAd(pick);
        const name = t.work.titles?.[p.id] ?? p.title;
        return [
          <li key={ad.img} className="flex w-[78vw] max-w-[320px] shrink-0 snap-start flex-col sm:w-auto sm:max-w-none">
            <AdPost ads={ads} ad={ad} alt={`${name}: ${ad.headline}, Facebook`} />
            <Link to={href(projectPath(p, lang))} aria-label={`${name}: ${HOME[lang].work.view}`} className="mt-2 flex min-h-[44px] items-center gap-2.5 text-[16px] font-bold underline-offset-4 hover:underline">
              <Flag code={p.country!} className="h-[14px] w-[21px] shrink-0 rounded-[2px] ring-1 ring-line" />
              <span className="min-w-0 truncate">{name}</span>
              <ChevronRight aria-hidden className="ml-auto h-5 w-5 shrink-0" />
            </Link>
          </li>,
        ];
      })}
    </AdRow>
    </div>
  );
}
