import { useEffect, useRef, useState, type ReactNode } from "react";
import { CalendarDays, Menu, X } from "lucide-react";
import { CALENDLY_URL, EMAIL, GOOGLE_PROFILE_URL, LINKEDIN_URL, WHATSAPP_DISPLAY, WHATSAPP_QUOTE_URL } from "../site";
import { currencyLabel, CurrencyProvider, useCurrency } from "../currency";
import { useHashScroll } from "../hashScroll";
import { CurrencyToggle, Logo, NAV, PrimaryBtn, useReveal, wrap } from "./ui";

const POLICIES = [
  { href: "/privacy/", label: "Privacy policy" },
  { href: "/terms/", label: "Terms of service" },
  { href: "/payment-terms/", label: "Payment terms" },
  { href: "/refunds/", label: "Refund and cancellation" },
  { href: "/cookies/", label: "Cookie notice" },
];

function navActive(href: string, path: string) {
  if (href === "/") return path === "/";
  if (href.startsWith("/#")) return false;
  return path === href || path.startsWith(href);
}

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const menuBtn = useRef<HTMLButtonElement>(null);
  const path = typeof window === "undefined" ? "/" : window.location.pathname;
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 24);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setOpen(false);
      menuBtn.current?.focus();
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);
  const solid = scrolled || open;
  return (
    <header className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${solid ? "bg-ink shadow-[0_10px_30px_-18px_rgba(0,0,0,0.6)]" : "bg-transparent"}`}>
      <div className={`${wrap} flex h-[68px] items-center justify-between gap-3`}>
        <Logo light />
        <nav aria-label="Main" className="hidden xl:block">
          <ul className="flex items-center gap-0.5">
            {NAV.map((n) => {
              const active = navActive(n.href, path);
              return (
                <li key={n.href}>
                  <a href={n.href} aria-current={active ? "page" : undefined} className={`rounded-full px-2.5 py-2 text-[13px] font-medium transition hover:bg-white/10 hover:text-white ${active ? "text-white" : "text-white/80"}`}>{n.label}</a>
                </li>
              );
            })}
          </ul>
        </nav>
        <div className="flex items-center gap-2">
          <CurrencyToggle variant="dark" size="compact" />
          <a href={CALENDLY_URL} target="_blank" rel="noopener noreferrer" className="hidden sm:inline-flex items-center gap-2 rounded-full bg-white px-4 py-2.5 text-[14px] font-semibold text-ink transition hover:bg-brand hover:text-white">
            <CalendarDays className="h-4 w-4" aria-hidden="true" /> Book a Consultation
          </a>
          <button
            ref={menuBtn}
            type="button"
            className="xl:hidden grid h-11 w-11 place-items-center rounded-full bg-white/10 text-white"
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>
      {open && (
        <nav id="mobile-nav" aria-label="Mobile" className="xl:hidden bg-ink pb-6">
          <ul className={`${wrap} grid gap-1`}>
            {NAV.map((n) => (
              <li key={n.href}>
                <a href={n.href} onClick={() => setOpen(false)} className="block rounded-xl px-3 py-3 text-[18px] font-semibold text-white hover:bg-white/10">{n.label}</a>
              </li>
            ))}
            <li className="pt-3"><PrimaryBtn href={CALENDLY_URL} external>Book a Consultation</PrimaryBtn></li>
          </ul>
        </nav>
      )}
    </header>
  );
}

export function Footer() {
  const { currency } = useCurrency();
  return (
    <footer className="bg-[#060A13] py-16 text-white/70">
      <div className={`${wrap} grid gap-12 md:grid-cols-2 lg:grid-cols-4`}>
        <div>
          <Logo light />
          <p className="mt-4 max-w-xs text-[14px] leading-relaxed">Agentic AI as a service, with the agents in development. Websites, web apps, and marketing are live. Based in Secunda, Mpumalanga, South Africa.</p>
        </div>
        <div>
          <p className="text-[13px] font-bold uppercase tracking-[0.14em] text-white">Explore</p>
          <ul className="mt-4 grid gap-2.5 text-[14px]">
            {NAV.map((n) => <li key={n.href}><a href={n.href} className="hover:text-white">{n.label}</a></li>)}
            <li><a href="/#pricing" className="hover:text-white">Pricing</a></li>
          </ul>
        </div>
        <div>
          <p className="text-[13px] font-bold uppercase tracking-[0.14em] text-white">Guides</p>
          <ul className="mt-4 grid gap-2.5 text-[14px]">
            <li><a href="/work/modern-dental/" className="hover:text-white">Modern Dental case study</a></li>
            <li><a href="/dental-website-design/" className="hover:text-white">Dental website design</a></li>
            <li><a href="/medical-practice-website-design/" className="hover:text-white">Medical practice websites</a></li>
            <li><a href="/dental-marketing-south-africa/" className="hover:text-white">Dental marketing in South Africa</a></li>
            <li><a href="/popia-websites-for-practices/" className="hover:text-white">POPIA and practice websites</a></li>
          </ul>
        </div>
        <div>
          <p className="text-[13px] font-bold uppercase tracking-[0.14em] text-white">Contact</p>
          <ul className="mt-4 grid gap-2.5 text-[14px]">
            <li><a href={WHATSAPP_QUOTE_URL} target="_blank" rel="noopener noreferrer" className="hover:text-white">WhatsApp {WHATSAPP_DISPLAY}</a></li>
            <li><a href={`mailto:${EMAIL}`} className="break-all hover:text-white">{EMAIL}</a></li>
            <li><a href={CALENDLY_URL} target="_blank" rel="noopener noreferrer" className="hover:text-white">Book a Consultation</a></li>
            <li><a href={LINKEDIN_URL} target="_blank" rel="noopener noreferrer" className="hover:text-white">LinkedIn</a></li>
            <li><a href={GOOGLE_PROFILE_URL} target="_blank" rel="noopener noreferrer" className="hover:text-white">Google profile</a></li>
          </ul>
        </div>
      </div>
      <div className={`${wrap} mt-12`}>
        <ul className="flex flex-wrap gap-x-6 gap-y-2 text-[14px]">
          {POLICIES.map((item) => (
            <li key={item.href}><a href={item.href} className="hover:text-white">{item.label}</a></li>
          ))}
        </ul>
      </div>
      <div className={`${wrap} mt-8 flex flex-col gap-2 text-[13px] text-white/45 sm:flex-row sm:justify-between`}>
        <p>© {new Date().getFullYear()} JScholtz Digital. All rights reserved.</p>
        <p>{currencyLabel(currency)}</p>
      </div>
    </footer>
  );
}

export function Shell({ children }: { children: ReactNode }) {
  useReveal();
  useHashScroll();
  return (
    <CurrencyProvider>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-white focus:px-4 focus:py-2 focus:text-ink">Skip to content</a>
      <Header />
      <main id="main">{children}</main>
      <Footer />
    </CurrencyProvider>
  );
}
