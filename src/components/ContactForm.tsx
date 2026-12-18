import { useState, type FormEvent } from "react";
import { Mail, MessageCircle } from "lucide-react";
import { CONSENT_LABEL, EMAIL, WHATSAPP_URL } from "../site";
import { SERVICE_OPTIONS } from "../data";

export function ContactForm() {
  const [error, setError] = useState("");
  function build(form: HTMLFormElement) {
    const d = new FormData(form);
    const get = (k: string) => String(d.get(k) ?? "").trim();
    if (get("jsd_hp")) {
      setError("Please contact us on WhatsApp or by email instead.");
      return null;
    }
    const name = get("name");
    const email = get("email");
    const business = get("business");
    const service = get("service");
    const message = get("message");
    const consent = d.get("consent") === "yes";
    if (!name || !message) {
      setError("Please add your name and a short message.");
      return null;
    }
    if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) {
      setError("Please enter a valid email address, or leave the email blank.");
      form.querySelector<HTMLInputElement>('input[name="email"]')?.focus();
      return null;
    }
    if (!consent) {
      setError("Please confirm that we may use these details only to reply to this enquiry.");
      return null;
    }
    setError("");
    const lines = [
      "Hi JScholtz Digital,",
      "",
      message,
      "",
      `Name: ${name}`,
      business && `Business: ${business}`,
      email && `Email: ${email}`,
      service && `Interested in: ${service}`,
      `Consent: ${CONSENT_LABEL}`,
    ].filter(Boolean) as string[];
    return { text: lines.join("\n"), subject: `Website enquiry from ${business || name}` };
  }
  function onWhatsApp(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const r = build(e.currentTarget);
    if (r) window.open(`${WHATSAPP_URL}?text=${encodeURIComponent(r.text)}`, "_blank", "noopener,noreferrer");
  }
  function onEmail(form: HTMLFormElement | null) {
    if (!form) return;
    const r = build(form);
    if (r) window.location.href = `mailto:${EMAIL}?subject=${encodeURIComponent(r.subject)}&body=${encodeURIComponent(r.text)}`;
  }
  const input = "mt-2 block w-full rounded-2xl bg-white/[0.07] px-4 py-3.5 text-[16px] text-white placeholder:text-white/40 ring-1 ring-white/15 transition focus:bg-white/10 focus:outline-none focus:ring-2 focus:ring-brand-light";
  return (
    <form id="enquiry-form" onSubmit={onWhatsApp} noValidate className="reveal rounded-[28px] bg-ink-3 p-6 sm:p-9" aria-describedby="form-note">
      <h3 className="text-[24px] font-extrabold tracking-[-0.03em]">Send a message</h3>
      <div className="hp-field" aria-hidden="true">
        <label>
          Leave this field empty
          <input name="jsd_hp" type="text" tabIndex={-1} autoComplete="off" defaultValue="" />
        </label>
      </div>
      <div className="mt-6 grid gap-5 sm:grid-cols-2">
        <label className="text-[14px] font-semibold text-white/80">Your name *<input name="name" autoComplete="name" required className={input} placeholder="Jane Smith" /></label>
        <label className="text-[14px] font-semibold text-white/80">Email<input name="email" type="email" inputMode="email" autoComplete="email" aria-invalid={error.startsWith("Please enter a valid email") || undefined} className={input} placeholder="you@business.com" /></label>
        <label className="text-[14px] font-semibold text-white/80">Business<input name="business" autoComplete="organization" className={input} placeholder="Business name" /></label>
        <label className="text-[14px] font-semibold text-white/80">Interested in
          <select name="service" defaultValue="" className={`${input} [&>option]:text-ink`}>
            <option value="">Choose a service</option>
            {SERVICE_OPTIONS.map((o) => <option key={o}>{o}</option>)}
          </select>
        </label>
        <label className="text-[14px] font-semibold text-white/80 sm:col-span-2">Message *<textarea name="message" required rows={4} className={input} placeholder="Tell us about the workflow or the website you need." /></label>
      </div>
      <label className="mt-5 flex items-start gap-3 text-[14px] leading-relaxed text-white/80">
        <input name="consent" type="checkbox" value="yes" className="mt-1 h-4 w-4 shrink-0 accent-[#4DA3FF]" />
        <span>{CONSENT_LABEL}</span>
      </label>
      {error && <p role="alert" className="mt-4 rounded-xl bg-[#3A1620] px-4 py-3 text-[14px] font-semibold text-[#FFB4C0]">{error}</p>}
      <div className="mt-6 flex flex-col gap-3 sm:flex-row">
        <button type="submit" className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-brand px-5 py-3.5 text-[15px] font-semibold text-white hover:bg-brand-light"><MessageCircle className="h-4 w-4" aria-hidden="true" />Send on WhatsApp</button>
        <button type="button" onClick={(e) => onEmail(e.currentTarget.form)} className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-white px-5 py-3.5 text-[15px] font-semibold text-ink hover:bg-paper"><Mail className="h-4 w-4" aria-hidden="true" />Send by email</button>
      </div>
      <p id="form-note" className="mt-5 text-[13px] leading-relaxed text-white/50">This opens WhatsApp or your email app with your message filled in. Nothing is stored on our server, and the message is not sent to an AI agent. We only use your details to reply, in line with POPIA. <a href="/privacy/" className="font-semibold text-white/80 underline underline-offset-4">Privacy policy</a>.</p>
    </form>
  );
}
