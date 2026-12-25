/**
 * Формата на началната страница: какво ви трябва → име → телефон или имейл → с какво се занимавате (по желание).
 * Всички полета се виждат наведнъж. Праща към /api/lead (Telegram) и EmailJS едновременно;
 * брои се за изпратено, ако мине поне единият път.
 */
import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { track } from "@vercel/analytics";
import { Check, LoaderCircle } from "lucide-react";
import { PHONE_PATTERN, sanitizePhone } from "./FormField";
import { ROUTES } from "../constants/business";
import { useLang } from "../i18n";
import { HOME, NEED_KEYS, type NeedKey } from "../i18n/sections/home";
import sendEmail from "../service/emailService";
import { attributionLine } from "../service/attribution";

const PHONE_RE = new RegExp(`^(?:${PHONE_PATTERN})$`);
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

/** `?service=` от страниците на услугите и от бутоните в началната страница. */
const NEED_ALIAS: Record<string, NeedKey> = {
  site: "site", sites: "site", menu: "site", care: "site", booking: "site",
  shop: "shop", store: "shop", both: "both", ads: "ads", seo: "ads",
};

const field =
  "h-[52px] w-full rounded-xl border bg-paper px-4 text-[17px] text-night placeholder:text-[#767674] transition-colors focus:border-night focus:outline-none focus:ring-1 focus:ring-night";

export default function LeadForm({ initial = "site" }: { initial?: NeedKey }) {
  const { lang, href } = useLang();
  const { search } = useLocation();
  const c = HOME[lang].contact;
  const [need, setNeed] = useState<NeedKey>(initial);
  const [name, setName] = useState("");
  const [contact, setContact] = useState("");
  const [trade, setTrade] = useState("");
  const [trap, setTrap] = useState("");
  const [errors, setErrors] = useState<{ name?: string; contact?: string }>({});
  const [state, setState] = useState<"idle" | "sending" | "sent" | "failed">("idle");

  useEffect(() => {
    const k = NEED_ALIAS[new URLSearchParams(search).get("service") ?? ""];
    if (k) setNeed(k);
  }, [search]);

  const isEmail = contact.includes("@");

  const submit = async (ev: React.FormEvent) => {
    ev.preventDefault();
    if (state === "sending") return;
    const v = contact.trim();
    const e: typeof errors = {};
    if (!name.trim()) e.name = c.errName;
    if (!v || (isEmail ? !EMAIL_RE.test(v) : !PHONE_RE.test(v))) e.contact = c.errPhone;
    setErrors(e);
    if (e.name || e.contact) {
      document.getElementById(e.name ? "lead-name" : "lead-contact")?.focus();
      return;
    }
    // Ботът вижда „изпратено“ и спира; на нас не идва нищо.
    if (trap) return setState("sent");

    setState("sending");
    const phone = isEmail ? "" : v;
    const email = isEmail ? v : "";
    const service = HOME.bg.contact.needs[need];
    const message = attributionLine();
    const viaTelegram = async () => {
      const res = await fetch("/api/lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name: name.trim(), phone, email, service, trade: trade.trim(), message, lang, page: window.location.pathname, source: "home", website: trap }),
      });
      const data = (await res.json().catch(() => ({}))) as { ok?: boolean };
      if (!res.ok || !data.ok) throw new Error(`lead ${res.status}`);
    };
    const viaEmail = () => sendEmail({ name: name.trim(), email, phone, service, message: `Име: ${name.trim()}\nДейност: ${trade.trim() || "—"}\n${message}` });
    const results = await Promise.allSettled([viaTelegram(), viaEmail()]);
    const ok = results.some((r) => r.status === "fulfilled");
    track(ok ? "contact_form_sent" : "contact_form_failed", { service });
    setState(ok ? "sent" : "failed");
  };

  if (state === "sent") {
    return (
      <div role="status" className="flex min-h-[360px] flex-col items-center justify-center text-center">
        <span className="flex h-14 w-14 items-center justify-center rounded-full bg-night text-paper"><Check className="h-7 w-7" strokeWidth={2.5} aria-hidden /></span>
        <h3 className="mt-5 text-[26px] font-extrabold leading-tight tracking-[-0.02em]">{c.okTitle}</h3>
        <p className="mt-2 text-[17px] text-mute">{c.okText}</p>
      </div>
    );
  }

  return (
    <form onSubmit={submit} noValidate className="relative">
      <fieldset>
        <legend className="mb-2 text-[16px] font-bold">{c.needLabel}</legend>
        <div className="grid grid-cols-2 gap-2">
          {NEED_KEYS.map((k) => (
            <label
              key={k}
              className={`flex min-h-[52px] cursor-pointer items-center justify-center rounded-xl border px-2 text-center text-[16px] font-semibold leading-tight transition-colors has-[:focus-visible]:outline has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-night ${
                need === k ? "border-night bg-night text-paper" : "border-[#c9c9c6] bg-paper text-night hover:border-night"
              }`}
            >
              <input type="radio" name="lead-need" value={k} checked={need === k} onChange={() => setNeed(k)} className="sr-only" />
              {c.needs[k]}
            </label>
          ))}
        </div>
      </fieldset>

      <div className="mt-5 grid gap-4">
        <div>
          <label htmlFor="lead-name" className="mb-1.5 block text-[16px] font-bold">{c.name}</label>
          <input id="lead-name" type="text" autoComplete="name" maxLength={80} value={name} onChange={(e) => { setName(e.target.value); setErrors((x) => ({ ...x, name: undefined })); }}
            aria-invalid={!!errors.name} aria-describedby={errors.name ? "lead-name-err" : undefined} className={`${field} ${errors.name ? "border-[#b3261e]" : "border-[#c9c9c6]"}`} />
          {errors.name && <p id="lead-name-err" role="alert" className="mt-1.5 text-[15px] font-medium text-[#b3261e]">{errors.name}</p>}
        </div>
        <div>
          <label htmlFor="lead-contact" className="mb-1.5 block text-[16px] font-bold">{c.phone}</label>
          <input id="lead-contact" type="text" autoComplete="tel" maxLength={120} value={contact}
            onChange={(e) => { const v = e.target.value; setContact(/[@\p{L}]/u.test(v) ? v : sanitizePhone(v)); setErrors((x) => ({ ...x, contact: undefined })); }}
            aria-invalid={!!errors.contact} aria-describedby={errors.contact ? "lead-contact-err" : undefined} className={`${field} ${errors.contact ? "border-[#b3261e]" : "border-[#c9c9c6]"}`} />
          {errors.contact && <p id="lead-contact-err" role="alert" className="mt-1.5 text-[15px] font-medium text-[#b3261e]">{errors.contact}</p>}
        </div>
        <div>
          <label htmlFor="lead-trade" className="mb-1.5 block text-[16px] font-bold">{c.trade} <span className="font-normal text-mute">({c.optional})</span></label>
          <input id="lead-trade" type="text" maxLength={160} value={trade} onChange={(e) => setTrade(e.target.value)} placeholder={c.tradePlaceholder} className={`${field} border-[#c9c9c6]`} />
        </div>
      </div>

      {/* Капан за ботове: извън екрана и извън Tab реда. */}
      <div aria-hidden className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <label>website<input type="text" name="website" tabIndex={-1} autoComplete="off" value={trap} onChange={(e) => setTrap(e.target.value)} /></label>
      </div>

      {state === "failed" && (
        <div role="alert" className="mt-4 rounded-xl border border-[#b3261e] px-4 py-3 text-[16px] leading-snug">
          <p className="font-bold text-[#b3261e]">{c.failTitle}</p>
          <p className="mt-0.5">{c.failText}</p>
        </div>
      )}

      <button type="submit" disabled={state === "sending"} className="mt-5 inline-flex h-14 w-full items-center justify-center gap-2 rounded-xl bg-night px-6 text-[18px] font-bold text-paper transition-colors hover:bg-[#2c2c2b] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-night disabled:opacity-60">
        {state === "sending" && <LoaderCircle className="h-5 w-5 animate-spin" aria-hidden />}
        {state === "sending" ? c.sending : c.submit}
      </button>
      <p className="mt-3 text-center text-[14px] leading-snug text-mute">
        {c.privacy}{" "}
        <Link to={href(ROUTES.privacy)} className="underline underline-offset-2 hover:text-night">{c.privacyLink}</Link>
      </p>
    </form>
  );
}
