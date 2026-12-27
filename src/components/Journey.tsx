/**
 * Пътят на клиента в четири стъпки, с рисунка до тях (по идеята на DakSchade от Alpha Reiniging).
 * Тръгва, когато рисунката е на екрана, минава веднъж по 5 секунди на стъпка и спира на последната.
 * На телефон рисунката, текстът на стъпката и бутонът за следващата се виждат заедно (Джан, 26.12.2026).
 */
import { useEffect, useRef, useState, type ReactNode, type TouchEvent } from "react";
import { ArrowRight, Bell, Check, CreditCard, Package, Phone, RotateCcw, Search, ShoppingBag, Star, Truck } from "lucide-react";
import { FaFacebook } from "react-icons/fa";
import { liveShot } from "../constants/projects";
import { useLang } from "../i18n";
import { COMMON, EXTRAS, type MainId } from "../services/extras";
import { GoogleG } from "./GoogleRating";
import { DARK, GHOST } from "./ui";

const STEP_MS = 5000;
const card = "rounded-2xl bg-paper shadow-[0_18px_40px_-22px_rgba(0,0,0,.45)] ring-1 ring-line";
const Bar = ({ w, dark }: { w: string; dark?: boolean }) => <i className={`block h-2.5 rounded-full ${dark ? "bg-[#c4c4c1]" : "bg-line"}`} style={{ width: w }} />;

export default function Journey({ id }: { id: MainId }) {
  const { lang } = useLang();
  const c = COMMON[lang];
  const j = EXTRAS[id][lang].journey;
  const dial = { bg: "+359", en: "+44", de: "+49", nl: "+32" }[lang];
  const stage = useRef<HTMLDivElement>(null);
  const [step, setStep] = useState(0);
  const [mode, setMode] = useState<"wait" | "run" | "still">("wait");

  // Чакаме рисунката да се види цяла; при намалено движение не тръгва сама.
  useEffect(() => {
    if (mode !== "wait" || !stage.current) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const need = window.matchMedia("(min-width: 1024px)").matches ? 0.92 : 0.7;
    const io = new IntersectionObserver(([e]) => { if (e.intersectionRatio >= need) setMode("run"); }, { threshold: [need] });
    io.observe(stage.current);
    return () => io.disconnect();
  }, [mode]);

  useEffect(() => {
    if (mode !== "run") return;
    const timer = window.setTimeout(() => (step < 3 ? setStep(step + 1) : setMode("still")), step < 3 ? STEP_MS : 400);
    return () => window.clearTimeout(timer);
  }, [mode, step]);

  const go = (i: number) => { setStep(i); setMode("still"); };
  const replay = () => { setStep(0); setMode("run"); };
  // Плъзгане с пръст наляво и надясно; вертикалното скролване не се пипа.
  const touch = useRef<{ x: number; y: number } | null>(null);
  const swipe = {
    onTouchStart: (e: TouchEvent) => { touch.current = { x: e.touches[0].clientX, y: e.touches[0].clientY }; },
    onTouchEnd: (e: TouchEvent) => {
      if (!touch.current) return;
      const dx = e.changedTouches[0].clientX - touch.current.x;
      const dy = e.changedTouches[0].clientY - touch.current.y;
      touch.current = null;
      if (Math.abs(dx) < 45 || Math.abs(dx) < 1.5 * Math.abs(dy)) return;
      go(Math.min(3, Math.max(0, step + (dx < 0 ? 1 : -1))));
    },
  };

  const notice = (title: string, I: typeof Bell, lines: string[], action?: ReactNode) => (
    <div className={`${card} w-full max-w-[340px] p-5`}>
      <div className="flex items-center gap-3">
        <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-night text-paper"><I className="h-[22px] w-[22px]" /></span>
        <p className="flex-1 text-[18px] font-extrabold leading-tight">{title}</p>
        <span className="text-[14px] text-mute">{c.now}</span>
      </div>
      <div className="mt-4 border-t border-line pt-4 text-[16px] leading-[1.5]">{lines.map((x, i) => <p key={x} className={i ? "text-mute" : "font-bold"}>{x}</p>)}</div>
      {action}
    </div>
  );
  const shot = (p: string) => <div className={`${card} w-full max-w-[430px] overflow-hidden`}><div className="flex h-7 items-center gap-1.5 border-b border-line px-3">{[0, 1, 2].map((x) => <i key={x} className="h-2 w-2 rounded-full bg-[#cfcfcc]" />)}</div><img src={liveShot(p)} alt="" width={1600} height={1000} loading="lazy" decoding="async" className="block aspect-[16/10] w-full object-cover" /></div>;
  const lead = notice(c.newLead, Bell, [c.person, j.job], <span className="mt-4 flex h-11 items-center justify-center gap-2 rounded-xl bg-night text-[16px] font-bold text-paper"><Phone className="h-4 w-4 fill-current" strokeWidth={0} />{dial} …</span>);

  const scenes: Record<MainId, ReactNode[]> = {
    site: [
      <div className={`${card} w-full max-w-[380px] p-4 sm:p-5`}>
        <div className="flex h-11 items-center gap-2.5 rounded-full border border-[#c9c9c6] px-4 text-[16px]"><Search className="h-4 w-4 shrink-0" /><span className="truncate">{j.query}</span></div>
        <div className="mt-4 rounded-xl border-2 border-night p-3.5"><p className="text-[18px] font-extrabold">{c.firm}</p><div className="mt-2.5 space-y-2"><Bar w="92%" dark /><Bar w="64%" dark /></div></div>
        <div className="px-3.5 pt-4"><p className="text-[16px] font-semibold text-mute">{c.other}</p><div className="mt-2.5"><Bar w="78%" /></div></div>
      </div>,
      shot("creative-homes"),
      <div className={`${card} w-full max-w-[340px] p-5`}>
        <p className="text-[17px] font-extrabold">{c.rating}</p>
        {[["90%", "70%"], ["82%", "54%"]].map((w) => <div key={w[0]} className="mt-4 border-t border-line pt-4"><span className="flex gap-1">{[0, 1, 2, 3, 4].map((x) => <Star key={x} className="h-5 w-5 fill-current" strokeWidth={0} />)}</span><div className="mt-3 space-y-2"><Bar w={w[0]} dark /><Bar w={w[1]} dark /></div></div>)}
      </div>,
      lead,
    ],
    ads: [
      <div className="grid w-full max-w-[440px] grid-cols-2 gap-3">
        <div className={`${card} p-3.5 sm:p-4`}>
          <GoogleG className="h-7 w-7" />
          <p className="mt-3 flex min-h-9 items-center gap-1.5 rounded-xl border border-[#c9c9c6] px-2.5 py-1.5 text-[13px] leading-tight"><Search className="h-3.5 w-3.5 shrink-0 max-[379px]:hidden" /><span>{j.query}</span></p>
          <p className="mt-3.5 text-[13px] font-bold">{c.sponsored}</p><p className="text-[16px] font-extrabold leading-tight">{c.firm}</p><div className="mt-2.5 space-y-2"><Bar w="95%" dark /><Bar w="60%" dark /></div>
        </div>
        <div className={`${card} p-3.5 sm:p-4`}>
          <FaFacebook className="h-7 w-7 text-[#1877F2]" />
          <p className="mt-3 text-[16px] font-extrabold leading-tight">{c.firm}</p><p className="text-[13px] text-mute">{c.sponsored}</p>
          <span className="mt-3 block aspect-[5/4] overflow-hidden rounded-lg"><img src={liveShot("alpha-reiniging")} alt="" width={1600} height={1000} loading="lazy" decoding="async" className="block h-full w-full origin-[93%_40%] scale-[1.75] object-cover object-[78%_50%]" /></span>
        </div>
      </div>,
      shot("alpha-reiniging"),
      <div className={`${card} w-full max-w-[320px] p-5`}>
        {[[c.name, c.person], [c.phone, `${dial} …`]].map(([l, v]) => <div key={l} className="mb-3.5"><p className="mb-1.5 text-[15px] font-bold">{l}</p><p className="flex h-11 items-center rounded-xl border border-[#c9c9c6] px-3.5 text-[16px]">{v}</p></div>)}
        <span className="flex h-12 items-center justify-center rounded-xl bg-night text-[17px] font-bold text-paper">{c.send}</span>
      </div>,
      lead,
    ],
    shop: [
      shot("arugen"),
      <div className={`${card} w-full max-w-[340px] p-5`}>
        {c.pay.map((x, i) => <p key={x} className={`mb-2.5 flex h-[52px] items-center gap-3 rounded-xl border px-4 text-[17px] font-semibold ${i ? "border-line" : "border-2 border-night"}`}>{i === 0 ? <CreditCard className="h-5 w-5" /> : i === 1 ? <Truck className="h-5 w-5" /> : <RotateCcw className="h-5 w-5" />}{x}{!i && <Check className="ml-auto h-5 w-5" strokeWidth={3} />}</p>)}
        <p className="flex justify-between px-1 pt-2 text-[18px] font-extrabold"><span>{c.total}</span><span>48,00 €</span></p>
      </div>,
      notice(c.newOrder, ShoppingBag, [`${j.job} · 48,00 €`, c.person, c.pay[0]]),
      <div className={`${card} w-full max-w-[340px] p-5`}>
        <p className="flex items-center gap-3 text-[18px] font-extrabold"><Package className="h-6 w-6" />{j.job}</p>
        <div className="mt-4 border-t border-line pt-4">{c.order.map((x, i) => <p key={x} className="relative flex items-center gap-3.5 pb-5 text-[17px] font-semibold last:pb-0">{i < 2 && <i className="absolute left-[13px] top-7 h-[calc(100%-26px)] w-0.5 bg-night" />}<span className="flex h-7 w-7 items-center justify-center rounded-full bg-night text-paper"><Check className="h-4 w-4" strokeWidth={3} /></span>{x}</p>)}</div>
      </div>,
    ],
  };

  return (
    <div className="mt-12 sm:mt-16">
      <h3 className="text-balance text-[26px] font-extrabold leading-[1.12] tracking-[-0.02em] sm:text-[34px]">{j.h}</h3>
      <div className="mt-2 grid gap-5 lg:mt-8 lg:grid-cols-[1.12fr_1fr] lg:items-stretch lg:gap-12">
        <div className="flex flex-col" {...swipe}>
          <ol className="grid grid-cols-4 gap-2 lg:hidden">
            {j.steps.map((x, i) => (
              <li key={x.t}>
                <button type="button" onClick={() => go(i)} aria-label={`${i + 1}. ${x.t}`} aria-current={i === step ? "step" : undefined} className="flex h-11 w-full items-center focus-visible:outline focus-visible:outline-2 focus-visible:outline-night">
                  <span className="block h-1.5 w-full overflow-hidden rounded-full bg-line">
                    {i <= step && <i className={`block h-full origin-left rounded-full bg-night ${i === step && mode === "run" && step < 3 ? "jrn-bar" : ""}`} />}
                  </span>
                </button>
              </li>
            ))}
          </ol>
          <div ref={stage} className="relative h-[318px] overflow-hidden rounded-[20px] bg-fog sm:h-[430px] lg:h-auto lg:min-h-[430px] lg:flex-1">
            <span className="absolute left-4 top-3 z-10 text-[13px] font-semibold text-mute lg:top-4">{c.example}</span>
            <div aria-hidden>
              {scenes[id].map((x, i) => (
                <div key={i} className={`absolute inset-0 flex items-center justify-center px-4 pt-6 transition-[opacity,transform] duration-700 ease-out motion-reduce:transition-none sm:px-8 ${i === step ? "opacity-100" : "invisible translate-y-2 opacity-0"}`}>{x}</div>
              ))}
            </div>
          </div>
          {/* Четирите текста са един върху друг: височината е на най-дългия и бутонът не скача. */}
          <div className="mt-5 grid lg:hidden">
            {j.steps.map((x, i) => (
              <div key={x.t} className={`flex gap-4 [grid-area:1/1] transition-opacity duration-500 motion-reduce:transition-none ${i === step ? "opacity-100" : "invisible opacity-0"}`}>
                <span aria-hidden className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-night text-[19px] font-bold text-paper">{i + 1}</span>
                <p><b className="block text-[22px] font-extrabold leading-tight tracking-[-0.01em]">{x.t}</b><span className="mt-1 block text-pretty text-[17px] leading-[1.4] text-mute">{x.d}</span></p>
              </div>
            ))}
          </div>
          <button type="button" onClick={() => (step < 3 ? go(step + 1) : replay())} className={`${step < 3 ? DARK : GHOST} mt-5 lg:hidden`}>
            {step < 3 ? <>{step + 2}. {j.steps[step + 1].t}<ArrowRight className="h-5 w-5 shrink-0" aria-hidden /></> : <><RotateCcw className="h-5 w-5 shrink-0" aria-hidden />{c.replay}</>}
          </button>
        </div>
        <div className="max-lg:hidden">
          <ol className="grid gap-2">
            {j.steps.map((s, i) => (
              <li key={s.t}>
                <button type="button" onClick={() => go(i)} aria-current={i === step ? "step" : undefined} className={`relative flex w-full gap-4 overflow-hidden rounded-2xl p-4 text-left transition-colors duration-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-night sm:p-5 ${i === step ? "bg-night text-paper" : "hover:bg-fog"}`}>
                  <span className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-[17px] font-bold ${i === step ? "bg-paper text-night" : "bg-fog text-night"}`}>{i + 1}</span>
                  <span><b className="block text-[19px] font-extrabold leading-tight sm:text-[21px]">{s.t}</b><span className={`mt-1 block text-pretty text-[16px] leading-[1.4] sm:text-[17px] ${i === step ? "text-[#c4c4c1]" : "text-mute"}`}>{s.d}</span></span>
                  {i === step && mode === "run" && step < 3 && <i aria-hidden className="jrn-bar absolute bottom-0 left-0 h-1 w-full origin-left bg-[#8a8a87]" />}
                </button>
              </li>
            ))}
          </ol>
          <button type="button" onClick={replay} className={`mt-2 inline-flex min-h-[44px] items-center gap-2 px-4 text-[16px] font-semibold underline-offset-4 hover:underline ${mode === "still" ? "" : "invisible"}`}><RotateCcw className="h-4 w-4" aria-hidden />{c.replay}</button>
        </div>
      </div>
      <style>{`.jrn-bar{animation:jrn ${STEP_MS}ms linear both}@keyframes jrn{from{transform:scaleX(0)}to{transform:scaleX(1)}}`}</style>
    </div>
  );
}
