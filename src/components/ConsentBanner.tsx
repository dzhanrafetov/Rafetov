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
    "min-h-[48px] flex-1 rounded-xl border-2 border-[#F5F2EA] px-4 text-[16px] font-semibold text-[#F5F2EA] hover:bg-[#F5F2EA] hover:text-[#1E1E1B] focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-offset-2 focus-visible:outline-[#FFC20E]";

  return (
    <div
      role="dialog"
      aria-live="polite"
      aria-label="Бисквитки"
      className="fixed inset-x-2 bottom-2 z-[60] mx-auto max-w-xl rounded-2xl border border-[#3A3934] bg-[#272723] p-4 text-[#F5F2EA] shadow-2xl sm:inset-x-4 sm:bottom-4 lg:left-6 lg:right-auto lg:mx-0 lg:max-w-md"
      style={{ marginBottom: "env(safe-area-inset-bottom, 0px)" }}
    >
      <p className="text-[15px] leading-snug">
        Ползвам бисквитки на Facebook (Meta Pixel), за да виждам кои реклами водят до запитвания. Без твое съгласие не ги зареждам.{" "}
        <Link to="/privacy" className="underline underline-offset-2">Повече</Link>
      </p>
      <div className="mt-3 flex gap-2">
        <button type="button" onClick={() => choose("granted")} className={btn}>Приемам</button>
        <button type="button" onClick={() => choose("denied")} className={btn}>Отказвам</button>
      </div>
    </div>
  );
}
