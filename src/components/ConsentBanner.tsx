/**
 * Банер за съгласие за Meta Pixel. Показва се само ако има VITE_META_PIXEL_ID и човекът още не е избрал.
 * Двата бутона са еднакво видими. Изборът се помни (localStorage) и може да се смени от линка „Бисквитки“.
 */
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { CONSENT_OPEN_EVENT, getConsent, pixelConfigured, setConsent, startPixel } from "../service/metaPixel";

export default function ConsentBanner() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!pixelConfigured()) return;
    if (getConsent() === null) setOpen(true);
    else startPixel();
    const reopen = () => setOpen(true);
    window.addEventListener(CONSENT_OPEN_EVENT, reopen);
    return () => window.removeEventListener(CONSENT_OPEN_EVENT, reopen);
  }, []);

  if (!open) return null;

  const choose = (v: "granted" | "denied") => {
    setConsent(v);
    setOpen(false);
  };
  const btn =
    "min-h-[40px] flex-1 rounded-lg border-2 border-[#F5F2EA] px-3 text-[15px] font-semibold text-[#F5F2EA] hover:bg-[#F5F2EA] hover:text-[#1E1E1B] focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-offset-2 focus-visible:outline-[#FFC20E]";

  return (
    <div
      role="dialog"
      aria-live="polite"
      aria-label="Бисквитки"
      className="fixed inset-x-0 bottom-0 z-[60] mx-auto max-w-xl rounded-t-xl border border-b-0 border-[#3A3934] bg-[#272723] px-3 pb-2.5 pt-2 text-[#F5F2EA] shadow-2xl sm:inset-x-4 sm:bottom-4 sm:rounded-xl sm:border-b lg:left-6 lg:right-auto lg:mx-0 lg:max-w-md"
      style={{ paddingBottom: "calc(0.625rem + env(safe-area-inset-bottom, 0px))" }}
    >
      <p className="text-[13px] leading-snug">
        Бисквитки на Facebook (Meta Pixel): виждам кои реклами носят запитвания. Без съгласие не ги зареждам.{" "}
        <Link to="/privacy" className="font-semibold text-[#F5F2EA] underline underline-offset-2">Повече</Link>
      </p>
      <div className="mt-2 flex gap-2">
        <button type="button" onClick={() => choose("granted")} className={btn}>Приемам</button>
        <button type="button" onClick={() => choose("denied")} className={btn}>Отказвам</button>
      </div>
    </div>
  );
}
