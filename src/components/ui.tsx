import { useEffect, type ReactNode } from "react";
import { ArrowRight } from "lucide-react";
import { useCurrency, type Currency } from "../currency";

export const wrap = "mx-auto w-full max-w-site px-5 sm:px-8 lg:px-10";

export const NAV = [
  { href: "/", label: "Home" },
  { href: "/ai-agents/", label: "AI Agents" },
  { href: "/technology-solutions/", label: "Technology Solutions" },
  { href: "/industries/", label: "Industries" },
  { href: "/#work", label: "Our Work" },
  { href: "/#about", label: "About" },
  { href: "/#contact", label: "Contact" },
];

export function useReveal() {
  useEffect(() => {
    const els = Array.from(document.querySelectorAll<HTMLElement>(".reveal"));
    if (!("IntersectionObserver" in window) || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      els.forEach((el) => el.classList.add("is-in"));
      return;
    }
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("is-in"); io.unobserve(e.target); } }),
      { rootMargin: "0px 0px -8% 0px", threshold: 0.08 },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
}

export function Eyebrow({ children, dark = false }: { children: ReactNode; dark?: boolean }) {
  return (
    <p className={`inline-flex items-center gap-2 text-[12px] sm:text-[13px] font-semibold uppercase tracking-[0.16em] ${dark ? "text-brand-light" : "text-brand"}`}>
      <span className={`h-2 w-2 rounded-[3px] ${dark ? "bg-brand-light" : "bg-brand"}`} aria-hidden="true" />
      {children}
    </p>
  );
}

export function PrimaryBtn({ href, children, external = false }: { href: string; children: ReactNode; external?: boolean }) {
  return (
    <a
      href={href}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      className="group inline-flex items-center justify-center gap-2 rounded-full bg-brand px-6 py-3.5 text-[15px] font-semibold text-white shadow-[0_8px_0_-2px_#0B4F9E] transition hover:-translate-y-0.5 hover:bg-brand-dark active:translate-y-0"
    >
      {children}
      <ArrowRight className="h-4 w-4 transition group-hover:translate-x-0.5" aria-hidden="true" />
    </a>
  );
}

export function SecondaryBtn({ href, children, external = false, dark = true }: { href: string; children: ReactNode; external?: boolean; dark?: boolean }) {
  return (
    <a
      href={href}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      className={`inline-flex items-center justify-center gap-2 rounded-full px-6 py-3.5 text-[15px] font-semibold transition ${dark ? "text-white ring-2 ring-white/25 hover:bg-white hover:text-ink" : "text-ink ring-2 ring-ink/15 hover:bg-ink hover:text-white"}`}
    >
      {children}
    </a>
  );
}

export function Logo({ light = false }: { light?: boolean }) {
  return (
    <a href="/" className="flex items-center gap-2.5" aria-label="JScholtz Digital, home">
      <img src="/assets/jsd-logo-400.png" alt="" width={36} height={36} className="h-9 w-9 shrink-0" />
      <span className={`text-[16px] font-bold tracking-[-0.02em] ${light ? "text-white" : "text-ink"}`}>
        JScholtz <span className={light ? "text-brand-light" : "text-brand"}>Digital</span>
      </span>
    </a>
  );
}

export function CurrencyToggle({ variant = "light", size = "default" }: { variant?: "light" | "dark"; size?: "default" | "compact" }) {
  const { currency, setCurrency } = useCurrency();
  const options: { id: Currency; label: string; name: string }[] = [
    { id: "ZAR", label: "R", name: "Show prices in South African rand" },
    { id: "USD", label: "$", name: "Show prices in US dollars" },
  ];
  const compact = size === "compact";
  return (
    <div role="group" aria-label="Price currency" className={`inline-flex rounded-full p-1 ${variant === "dark" ? "bg-white/10" : "bg-ink/5"}`}>
      {options.map((o) => {
        const active = currency === o.id;
        return (
          <button
            key={o.id}
            type="button"
            aria-pressed={active}
            aria-label={o.name}
            onClick={() => setCurrency(o.id)}
            className={`rounded-full font-bold transition ${compact ? "h-8 min-w-8 px-2.5 text-[13px]" : "h-10 min-w-10 px-3.5 text-[15px]"} ${
              active
                ? variant === "dark" ? "bg-white text-ink" : "bg-ink text-white"
                : variant === "dark" ? "text-white/70 hover:text-white" : "text-ink/55 hover:text-ink"
            }`}
          >
            {o.label}
          </button>
        );
      })}
    </div>
  );
}

export function SectionHead({ eyebrow, title, intro, dark = false }: { eyebrow: string; title: ReactNode; intro?: ReactNode; dark?: boolean }) {
  return (
    <div className="reveal max-w-3xl">
      <Eyebrow dark={dark}>{eyebrow}</Eyebrow>
      <h2 className={`h2 mt-5 ${dark ? "text-white" : "text-ink"}`}>{title}</h2>
      {intro && <p className={`mt-5 text-[17px] leading-relaxed sm:text-[18px] ${dark ? "text-white/70" : "text-slate-600"}`}>{intro}</p>}
    </div>
  );
}

export function StatusPill({ onDark = false }: { onDark?: boolean }) {
  return (
    <span className={`inline-flex items-center rounded-full px-3 py-1 text-[12px] font-bold uppercase tracking-[0.12em] ring-1 ${onDark ? "bg-brand/15 text-brand-light ring-brand-light/40" : "bg-brand/10 text-brand ring-brand/25"}`}>
      In Development
    </span>
  );
}

export function PageHero({ eyebrow, title, intro, children }: { eyebrow: string; title: ReactNode; intro: ReactNode; children?: ReactNode }) {
  return (
    <section className="relative overflow-hidden bg-ink text-white">
      <div className="dot-grid absolute inset-0" aria-hidden="true" />
      <div className={`${wrap} relative pt-32 pb-16 sm:pt-36 sm:pb-20 lg:pt-40`}>
        <Eyebrow dark>{eyebrow}</Eyebrow>
        <h1 className="display mt-6 max-w-4xl text-[clamp(2.6rem,7vw,5.2rem)]">{title}</h1>
        <p className="mt-6 max-w-2xl text-[17px] leading-relaxed text-white/75 sm:text-[19px]">{intro}</p>
        {children && <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">{children}</div>}
      </div>
    </section>
  );
}
