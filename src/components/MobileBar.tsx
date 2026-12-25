import { useEffect, useState, type ReactNode } from "react";
import { Link } from "react-router-dom";
import { track } from "@vercel/analytics";
import { PenLine, Phone } from "lucide-react";
import { useLang } from "../i18n";
import { HOME } from "../i18n/sections/home";
import { BUSINESS, VIBER_HREF, whatsappHref } from "../constants/business";
import ViberIcon from "./ViberIcon";
import WhatsAppIcon from "./WhatsAppIcon";
import { useFormLink } from "./ui";

/**
 * Долна лента на телефон: Обаждане · Viber · WhatsApp · Оферта. Появява се след първия екран и се крие,
 * когато формата или футърът са на екрана, защото там вече има същите бутони.
 */
export default function MobileBar() {
  const [visible, setVisible] = useState(false);
  const { t, lang, href } = useLang();
  const c = HOME[lang].bar;
  const toForm = useFormLink();

  useEffect(() => {
    let queued = false;
    const update = () => {
      queued = false;
      const hidden = [document.getElementById("contact"), document.querySelector("footer")].some((el) => {
        const r = el?.getBoundingClientRect();
        return !!r && r.top < window.innerHeight * 0.85 && r.bottom > 0;
      });
      setVisible(window.scrollY > 500 && !hidden);
    };
    const onScroll = () => {
      if (queued) return;
      queued = true;
      requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  const cell = "flex h-[62px] flex-col items-center justify-center gap-1 text-[13px] font-semibold leading-none";
  const icon = (i: ReactNode) => <span className="flex h-7 w-7 items-center justify-center">{i}</span>;
  return (
    <div
      className={`fixed inset-x-0 bottom-0 z-30 grid grid-cols-4 border-t border-line bg-paper text-night transition-[transform,visibility] duration-300 ease-out lg:hidden ${visible ? "" : "invisible translate-y-full"}`}
      style={{ paddingBottom: "env(safe-area-inset-bottom, 0px)" }}
    >
      <a href={BUSINESS.phoneHref} className={cell}>{icon(<Phone className="h-[22px] w-[22px] fill-current" strokeWidth={0} aria-hidden />)}{c.call}</a>
      <a href={VIBER_HREF} target="_blank" rel="noopener noreferrer" className={`${cell} border-l border-line`}>{icon(<ViberIcon className="h-6 w-6" />)}Viber</a>
      <a href={whatsappHref(t.whatsapp.text)} target="_blank" rel="noopener noreferrer" className={`${cell} border-l border-line`}>{icon(<WhatsAppIcon className="h-[26px] w-[26px]" />)}WhatsApp</a>
      <Link to={href("/#contact")} onClick={(e) => { track("mobilebar_form_cta"); toForm(e); }} className={`${cell} bg-night text-paper`}>{icon(<PenLine className="h-[22px] w-[22px]" aria-hidden />)}{c.offer}</Link>
    </div>
  );
}
