import { ArrowRight, ArrowUpRight, Check, MapPin, MessageCircle, Plus } from "lucide-react";
import {
  AGENTS, AI_PROCESS, CARE_PLANS, COMPARISON, getFaqs, INDUSTRIES, PACKAGES, PACKAGE_TERMS, PROCESS, PROJECTS, SECURITY_PLANNED, SECURITY_TODAY, SERVICES, STANDALONE, TECHNOLOGY_GROUPS, type Project,
} from "../data";
import { currencyLabel, formatPrice, useCurrency } from "../currency";
import { CALENDLY_URL, EMAIL, GOOGLE_PROFILE_URL, LINKEDIN_URL, WHATSAPP_DISPLAY, WHATSAPP_QUOTE_URL, WHATSAPP_URL } from "../site";
import { ContactForm } from "../components/ContactForm";
import { HeroVisual } from "../components/HeroVisual";
import { CurrencyToggle, Eyebrow, PrimaryBtn, SecondaryBtn, SectionHead, StatusPill, wrap } from "../components/ui";
import { FileText, Files, Globe2, LayoutDashboard, LifeBuoy, Linkedin, Mail, MapPin as PinIcon, Megaphone, Search, ShieldCheck } from "lucide-react";

const ICONS: Record<string, typeof FileText> = {
  page: FileText, pages: Files, app: LayoutDashboard, care: LifeBuoy, pin: PinIcon, search: Search, ads: Megaphone, shield: ShieldCheck,
};

function BrowserFrame({ src, alt, label, className = "" }: { src: string; alt: string; label: string; className?: string }) {
  return (
    <figure className={`overflow-hidden rounded-[14px] bg-[#1C2740] ring-1 ring-white/10 shadow-[0_30px_60px_-30px_rgba(0,0,0,0.65)] ${className}`}>
      <div className="flex items-center gap-2 px-3.5 py-2.5">
        <span className="h-2.5 w-2.5 rounded-full bg-[#FF5F57]" /><span className="h-2.5 w-2.5 rounded-full bg-[#FEBC2E]" /><span className="h-2.5 w-2.5 rounded-full bg-[#28C840]" />
        <span className="ml-2 truncate rounded-md bg-ink/70 px-2.5 py-1 text-[11px] font-medium text-white/70">{label}</span>
      </div>
      <img src={src} alt={alt} width={1200} height={750} loading="lazy" decoding="async" className="block h-auto w-full" />
    </figure>
  );
}

function PhoneFrame({ src, alt, className = "" }: { src: string; alt: string; className?: string }) {
  return (
    <figure className={`overflow-hidden rounded-[26px] bg-ink p-[7px] ring-1 ring-white/15 shadow-[0_30px_60px_-24px_rgba(0,0,0,0.7)] ${className}`}>
      <img src={src} alt={alt} width={390} height={844} loading="lazy" decoding="async" className="block h-auto w-full rounded-[20px]" />
    </figure>
  );
}

export function Hero() {
  const { currency } = useCurrency();
  const items = ["AI agents, in development", "Websites", "Web apps", "SEO", "Google Business Profile", "Ads management", "Security checks", "Care plans"];
  const row = [...items, ...items];
  return (
    <section id="top" className="relative overflow-hidden bg-ink text-white">
      <div className="dot-grid absolute inset-0" aria-hidden="true" />
      <div className={`${wrap} relative grid items-center gap-12 pt-32 pb-16 sm:pt-36 lg:grid-cols-[1.05fr_0.95fr] lg:gap-10 lg:pt-40 lg:pb-20`}>
        <div>
          <Eyebrow dark>Agentic AI as a service. Agents in development.</Eyebrow>
          <h1 className="display mt-6 text-[clamp(2.7rem,7.4vw,5.6rem)]">
            Your Next Employee Is <span className="text-brand-light">AI.</span>
          </h1>
          <p className="mt-7 max-w-[36rem] text-[17px] leading-relaxed text-white/75 sm:text-[19px]">
            We build, deploy and manage intelligent AI agents that automate business workflows, reduce repetitive work and deliver measurable results.
          </p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center">
            <PrimaryBtn href="/ai-agents/">Explore AI Agents</PrimaryBtn>
            <SecondaryBtn href={CALENDLY_URL} external>Book a Free AI Consultation</SecondaryBtn>
          </div>
          <ul className="mt-10 grid max-w-xl grid-cols-1 gap-3 text-[14px] text-white/70 sm:grid-cols-3">
            {["Five agents, all in development", "Websites and web apps, live now", currency === "USD" ? "Prices in US dollars" : "Prices in South African rand"].map((t) => (
              <li key={t} className="flex items-start gap-2"><Check className="mt-0.5 h-4 w-4 shrink-0 text-brand-light" aria-hidden="true" />{t}</li>
            ))}
          </ul>
        </div>
        <HeroVisual />
      </div>
      <div className="relative bg-brand py-4 text-white" aria-hidden="true">
        <div className="overflow-hidden">
          <div className="marquee flex w-max gap-10 whitespace-nowrap text-[15px] font-bold uppercase tracking-[0.12em] sm:text-[17px]">
            {row.map((t, i) => (
              <span key={i} className="flex items-center gap-10">{t}<span className="h-1.5 w-1.5 rounded-full bg-white/70" /></span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export function ComparisonSection() {
  return (
    <section className="bg-white py-24 sm:py-32">
      <div className={wrap}>
        <SectionHead
          eyebrow="Traditional SaaS and agentic AI"
          title={<>Software you operate, or work <span className="text-brand">an agent does.</span></>}
          intro="The agent column is the service we are building. It is not a live product on this site, and it is not a promise of savings."
        />
        <div className="mt-12 overflow-hidden rounded-[28px] ring-1 ring-ink/10">
          <div className="grid grid-cols-1 bg-paper text-[13px] font-bold uppercase tracking-[0.14em] text-ink/60 sm:grid-cols-2">
            <p className="px-6 py-4">Traditional SaaS</p>
            <p className="border-t border-ink/10 px-6 py-4 sm:border-l sm:border-t-0">Agentic AI, in development</p>
          </div>
          <ul>
            {COMPARISON.map((row) => (
              <li key={row.saas} className="grid grid-cols-1 border-t border-ink/10 sm:grid-cols-2">
                <p className="px-6 py-5 text-[16px] leading-relaxed text-slate-600">{row.saas}</p>
                <p className="border-t border-ink/10 bg-ink px-6 py-5 text-[16px] leading-relaxed text-white/85 sm:border-l sm:border-t-0">{row.agent}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

export function WorkforceSection({ detailed = false }: { detailed?: boolean }) {
  return (
    <section className="bg-paper py-24 sm:py-32">
      <div className={wrap}>
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <SectionHead
            eyebrow="AI workforce"
            title={<>Five agents. <span className="text-brand">None live yet.</span></>}
            intro="Each agent below is in development. We will not describe one as ready to deploy until it is."
          />
          {!detailed && <a href="/ai-agents/" className="reveal inline-flex items-center gap-2 text-[15px] font-bold text-ink underline decoration-brand decoration-2 underline-offset-[6px]">Explore AI Agents<ArrowRight className="h-4 w-4" aria-hidden="true" /></a>}
        </div>
        <ul className="mt-12 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {AGENTS.map((agent) => (
            <li key={agent.slug} className="reveal flex flex-col rounded-[22px] bg-white p-6">
              <StatusPill />
              <h3 className="mt-5 text-[22px] font-extrabold tracking-[-0.03em] text-ink">{agent.name}</h3>
              <p className="mt-3 flex-1 text-[15px] leading-relaxed text-slate-600">{agent.summary}</p>
              <a href={agent.path} className="mt-6 inline-flex items-center gap-1.5 text-[15px] font-bold text-brand">View this agent<ArrowRight className="h-4 w-4" aria-hidden="true" /></a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function ServicesSection({ showLink = true }: { showLink?: boolean }) {
  const { currency } = useCurrency();
  return (
    <section id="services" className="scroll-mt-16 bg-white py-24 sm:py-32">
      <div className={wrap}>
        <SectionHead
          eyebrow="Technology Solutions"
          title={<>Websites, software, and marketing <span className="text-brand">we deliver now.</span></>}
          intro={<>AI agents are quoted separately and are in development. {currencyLabel(currency)}{showLink && <> <a className="font-semibold text-brand underline underline-offset-4" href="/technology-solutions/">See technology solutions</a>.</>}</>}
        />
        <div className="mt-14 grid gap-12">
          {TECHNOLOGY_GROUPS.map((group) => {
            const items = SERVICES.filter((s) => group.serviceTitles.includes(s.title));
            return (
              <div key={group.id} id={group.id}>
                <h3 className="text-[24px] font-extrabold tracking-[-0.03em] text-ink">{group.title}</h3>
                <p className="mt-2 max-w-3xl text-[16px] leading-relaxed text-slate-600">{group.body}</p>
                <ul className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                  {items.map((s) => {
                    const Icon = ICONS[s.icon];
                    const price = s.priceId ? formatPrice(s.priceId, currency) : "Ask for a quote";
                    return (
                      <li key={s.title} className="reveal flex flex-col rounded-[22px] bg-paper p-6">
                        <span className="grid h-12 w-12 place-items-center rounded-2xl bg-brand/10 text-brand">
                          <Icon className="h-6 w-6" aria-hidden="true" />
                        </span>
                        <h4 className="mt-5 text-[18px] font-bold tracking-[-0.02em] text-ink">{s.title}</h4>
                        <p className="mt-2 flex-1 text-[15px] leading-relaxed text-slate-600">{s.body}</p>
                        <p className="mt-5 text-[15px] font-bold text-brand">{price}</p>
                      </li>
                    );
                  })}
                </ul>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export function ProcessSection() {
  return (
    <section id="process" className="scroll-mt-16 bg-ink py-24 text-white sm:py-32">
      <div className={`${wrap} relative`}>
        <SectionHead dark eyebrow="How it works" title={<>Four steps, from the brief <span className="text-brand-light">to the outcome.</span></>} intro="This is how a managed AI agent will be delivered. The service is in development. Website projects still follow the five delivery steps on the technology page." />
        <ol className="mt-14 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {AI_PROCESS.map((s, i) => (
            <li key={s.title} className="reveal rounded-[22px] bg-ink-3 p-6">
              <span className="text-[48px] font-extrabold leading-none tracking-[-0.06em] text-brand-light">{String(i + 1).padStart(2, "0")}</span>
              <h3 className="mt-5 text-[20px] font-bold tracking-[-0.02em]">{s.title}</h3>
              <p className="mt-2 text-[15px] leading-relaxed text-white/70">{s.body}</p>
            </li>
          ))}
        </ol>
        <p className="mt-8"><a href="/technology-solutions/#delivery" className="inline-flex items-center gap-2 text-[15px] font-semibold text-brand-light">Website delivery steps<ArrowRight className="h-4 w-4" aria-hidden="true" /></a></p>
      </div>
    </section>
  );
}

function pkgLink(name: string) {
  return `${WHATSAPP_URL}?text=${encodeURIComponent(`Hi JScholtz Digital, I'm interested in the ${name} package.`)}`;
}

export function PricingSection() {
  const { currency } = useCurrency();
  return (
    <section id="pricing" className="scroll-mt-16 bg-paper py-24 sm:py-32">
      <span id="packages" className="sr-only" aria-hidden="true" />
      <div className={wrap}>
        <SectionHead
          eyebrow="Pricing"
          title={<>AI work is quoted. Website prices <span className="text-brand">stay published.</span></>}
          intro="Request a quote for an AI agent. There is no discount, and no guaranteed saving or revenue. The packages below are for websites, care, and ads."
        />
        <ul className="mt-10 grid gap-4 lg:grid-cols-3">
          {[
            ["Once-off implementation fee", "Quoted per workflow, after Discover. Not a published rate."],
            ["Monthly managed AI agent service", "Quoted. This is not a live subscription, because the agents are in development."],
            ["Optional outcome-based pricing", "Discussed per engagement. It is not a promise of revenue or savings."],
          ].map(([title, body]) => (
            <li key={title} className="reveal flex flex-col rounded-[22px] bg-white p-6">
              <h3 className="text-[20px] font-extrabold tracking-[-0.03em] text-ink">{title}</h3>
              <p className="mt-3 flex-1 text-[15px] leading-relaxed text-slate-600">{body}</p>
              <a href="/#contact" className="mt-6 inline-flex items-center gap-2 text-[15px] font-bold text-brand">Request a Quote<ArrowRight className="h-4 w-4" aria-hidden="true" /></a>
            </li>
          ))}
        </ul>

        <div className="mt-16 flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h3 className="text-[clamp(1.8rem,3vw,2.6rem)] font-extrabold leading-[1.05] tracking-[-0.03em] text-ink">Website and marketing packages</h3>
            <p className="mt-3 max-w-xl text-[16px] text-slate-600">{currencyLabel(currency)} Ad spend is extra and is paid to Meta.</p>
          </div>
          <CurrencyToggle />
        </div>
        <div className="mt-8 grid gap-5 lg:grid-cols-3">
          {PACKAGES.map((p) => {
            const dark = p.featured;
            return (
              <article key={p.name} className={`reveal relative flex flex-col rounded-[26px] p-7 sm:p-8 ${dark ? "bg-ink text-white lg:-my-4 lg:py-12" : "bg-white text-ink"}`}>
                {dark && <span className="absolute right-6 top-6 rounded-full bg-brand px-3 py-1 text-[12px] font-bold uppercase tracking-[0.1em] text-white">Most popular</span>}
                <h3 className="text-[24px] font-extrabold tracking-[-0.03em]">{p.name}</h3>
                <p className={`mt-1 text-[15px] ${dark ? "text-white/70" : "text-slate-600"}`}>{p.tagline}</p>
                <p className="mt-8 flex items-baseline gap-1.5">
                  <span className="text-[44px] font-extrabold leading-none tracking-[-0.05em]">{formatPrice(p.monthlyId, currency, { period: false })}</span>
                  <span className={`text-[15px] font-semibold ${dark ? "text-white/60" : "text-slate-500"}`}>/mo</span>
                </p>
                <p className={`mt-2 text-[14px] font-medium ${dark ? "text-white/70" : "text-slate-600"}`}>{formatPrice(p.setupId, currency)} once-off setup</p>
                <ul className="mt-8 grid flex-1 gap-3">
                  {p.includes.map((inc) => (
                    <li key={inc} className="flex items-start gap-3 text-[15px]">
                      <span className={`mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full ${dark ? "bg-brand text-white" : "bg-brand/10 text-brand"}`}><Check className="h-3.5 w-3.5" aria-hidden="true" /></span>
                      {inc}
                    </li>
                  ))}
                </ul>
                <a href={pkgLink(p.name)} target="_blank" rel="noopener noreferrer" className={`mt-9 inline-flex items-center justify-center gap-2 rounded-full px-5 py-3.5 text-[15px] font-semibold transition ${dark ? "bg-brand text-white hover:bg-brand-light" : "bg-ink text-white hover:bg-brand"}`}>
                  Ask about {p.name}<ArrowRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </article>
            );
          })}
        </div>
        <ul className="reveal mt-8 flex flex-wrap gap-2">
          {[...PACKAGE_TERMS, `Ad spend extra, paid to Meta (${formatPrice("adSpend", currency)} suggested minimum)`].map((t) => (
            <li key={t} className="rounded-full bg-white px-3.5 py-2 text-[13px] font-semibold text-ink">{t}</li>
          ))}
        </ul>
        <div className="mt-16 grid gap-10 lg:grid-cols-[1fr_1.4fr]">
          <div>
            <h3 className="text-[28px] font-extrabold tracking-[-0.03em] text-ink">Care plans</h3>
            <ul className="mt-5 grid gap-4">
              {CARE_PLANS.map((c) => (
                <li key={c.name} className="rounded-[20px] bg-white p-6">
                  <p className="text-[18px] font-bold text-ink">{c.name}</p>
                  <p className="text-[13px] font-semibold text-brand">{c.where}</p>
                  <p className="mt-2 text-[15px] leading-relaxed text-slate-600">{c.detail}</p>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="text-[28px] font-extrabold tracking-[-0.03em] text-ink">Standalone services</h3>
            <ul className="mt-5 grid gap-2.5 sm:grid-cols-2">
              {STANDALONE.map((s) => (
                <li key={s.title} className={`flex items-center justify-between gap-4 rounded-[18px] bg-white px-5 py-4 ${s.note ? "sm:col-span-2" : ""}`}>
                  <span>
                    <span className="block text-[15px] font-bold text-ink">{s.title}</span>
                    {s.note && <span className="mt-0.5 block text-[13px] text-slate-500">{s.note}</span>}
                  </span>
                  <span className="text-[15px] font-bold text-brand">{formatPrice(s.priceId, currency)}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

export function SecuritySection() {
  return (
    <section id="security" className="scroll-mt-16 bg-white py-24 sm:py-32">
      <div className={wrap}>
        <SectionHead
          eyebrow="Security and reliability"
          title={<>What is live today, and what is <span className="text-brand">planned.</span></>}
          intro="Managed AI agents are in development. The planned controls are not switched on. They describe how that service is intended to work."
        />
        <div className="mt-12 grid gap-6 lg:grid-cols-2">
          <div className="rounded-[24px] bg-ink p-7 text-white">
            <p className="text-[13px] font-bold uppercase tracking-[0.14em] text-brand-light">In place today</p>
            <ul className="mt-6 grid gap-5">
              {SECURITY_TODAY.map((item) => (
                <li key={item.title}>
                  <p className="font-bold">{item.title}</p>
                  <p className="mt-1 text-[15px] leading-relaxed text-white/70">{item.body}</p>
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-[24px] bg-paper p-7">
            <p className="text-[13px] font-bold uppercase tracking-[0.14em] text-brand">Planned</p>
            <ul className="mt-6 grid gap-5">
              {SECURITY_PLANNED.map((item) => (
                <li key={item.title}>
                  <p className="font-bold text-ink">{item.title}</p>
                  <p className="mt-1 text-[15px] leading-relaxed text-slate-600">{item.body}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

function ProjectCard({ p, i }: { p: Project; i: number }) {
  const flip = i % 2 === 1;
  return (
    <article className="reveal grid items-center gap-8 lg:grid-cols-2 lg:gap-16">
      <div className={`relative rounded-[28px] bg-paper p-5 pb-10 sm:p-8 sm:pb-12 ${flip ? "lg:order-2" : ""}`}>
        <div className="dot-grid-dark absolute inset-0 rounded-[28px]" aria-hidden="true" />
        <BrowserFrame src={`/media/work/${p.slug}-desktop.webp`} alt={`${p.name} website on desktop`} label={p.urlLabel ?? "Private preview"} className="relative" />
        <PhoneFrame src={`/media/work/${p.slug}-mobile.webp`} alt={`${p.name} website on a phone`} className="absolute -bottom-6 right-4 w-[24%] sm:right-8" />
      </div>
      <div className={flip ? "lg:order-1" : ""}>
        <p className="text-[13px] font-semibold uppercase tracking-[0.14em] text-brand">{p.industry}</p>
        <h3 className="mt-3 text-[clamp(1.75rem,3.4vw,2.6rem)] font-extrabold leading-[1.05] tracking-[-0.035em] text-ink">{p.name}</h3>
        <p className="mt-2 flex items-center gap-1.5 text-[14px] font-medium text-slate-500"><MapPin className="h-4 w-4" aria-hidden="true" />{p.place}</p>
        <p className="mt-5 text-[17px] leading-relaxed text-slate-600">{p.summary}</p>
        <ul className="mt-6 flex flex-wrap gap-2">
          {p.built.map((b) => <li key={b} className="rounded-full bg-paper px-3.5 py-2 text-[13px] font-semibold text-ink">{b}</li>)}
        </ul>
        <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-3">
          {p.url && (
            <a href={p.url} target="_blank" rel="noopener noreferrer" className="group inline-flex items-center gap-1.5 text-[15px] font-bold text-ink underline decoration-brand decoration-2 underline-offset-[6px]">
              Visit {p.urlLabel}<ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
          )}
          {p.extraLink && <a href={p.extraLink.href} className="inline-flex items-center gap-1.5 text-[15px] font-semibold text-slate-600 hover:text-brand">{p.extraLink.label}<ArrowRight className="h-4 w-4" aria-hidden="true" /></a>}
          {p.note && <p className="text-[14px] font-medium text-slate-500">{p.note}</p>}
        </div>
      </div>
    </article>
  );
}

export function WorkSection() {
  return (
    <div id="work" className="scroll-mt-16">
      <section id="portfolio" className="scroll-mt-16 bg-paper py-24 sm:py-32">
        <div className={wrap}>
          <SectionHead eyebrow="Our work" title={<>Real clients. <span className="text-brand">Real sites.</span></>} intro="Every project here is real client work. No mock-ups, no made-up logos, and no invented results." />
          <div className="mt-16 grid gap-24 sm:gap-32">
            {PROJECTS.map((p, i) => <ProjectCard key={p.slug} p={p} i={i} />)}
          </div>
        </div>
      </section>
    </div>
  );
}

export function IndustriesSection({ directoryLink = true }: { directoryLink?: boolean }) {
  return (
    <section id="industries" className="relative scroll-mt-16 overflow-hidden bg-ink py-24 text-white sm:py-32">
      <div className="dot-grid absolute inset-0" aria-hidden="true" />
      <div className={`${wrap} relative`}>
        <SectionHead dark eyebrow="Industries" title={<>Built around work we <span className="text-brand-light">can show.</span></>} intro="These are the industries with live projects. We have not added verticals we cannot point to." />
        <ul className="mt-14 grid gap-4 md:grid-cols-2">
          {INDUSTRIES.map((ind, i) => (
            <li key={ind.title} className={`reveal flex flex-col rounded-[24px] p-7 sm:p-9 ${ind.featured ? "bg-brand" : "bg-ink-3"}`}>
              <span className="text-[14px] font-bold text-white/60">0{i + 1}</span>
              <h3 className="mt-8 text-[clamp(1.6rem,3vw,2.2rem)] font-extrabold leading-[1.05] tracking-[-0.03em]">{ind.title}</h3>
              <p className={`mt-3 flex-1 text-[16px] leading-relaxed ${ind.featured ? "text-white/85" : "text-white/70"}`}>{ind.body}</p>
              <p className="mt-6 text-[14px] font-semibold">Live example: <span className={ind.featured ? "text-white" : "text-brand-light"}>{ind.example}</span></p>
              {ind.links.length > 0 && (
                <div className="mt-4 flex flex-wrap gap-2">
                  {ind.links.map((l) => (
                    <a key={l.href} href={l.href} className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3.5 py-2 text-[13px] font-semibold hover:bg-white hover:text-brand">{l.label}<ArrowRight className="h-3.5 w-3.5" aria-hidden="true" /></a>
                  ))}
                </div>
              )}
            </li>
          ))}
        </ul>
        {directoryLink && <p className="mt-8"><a href="/industries/" className="inline-flex items-center gap-2 font-semibold text-brand-light">All industries<ArrowRight className="h-4 w-4" aria-hidden="true" /></a></p>}
      </div>
    </section>
  );
}

export function AboutSection() {
  return (
    <section id="about" className="scroll-mt-16 bg-white py-24 sm:py-32">
      <div className={`${wrap} grid gap-12 lg:grid-cols-2 lg:items-center`}>
        <div className="reveal">
          <Eyebrow>About</Eyebrow>
          <h2 className="h2 mt-5 text-ink">Live websites today. <span className="text-brand">AI agents next.</span></h2>
          <p className="mt-5 text-[17px] leading-relaxed text-slate-600">JScholtz Digital is based in Secunda and works with clients anywhere. The websites in Our Work are live. The five AI agents are in development and are not ready to deploy.</p>
        </div>
        <ul className="reveal grid gap-4 sm:grid-cols-2">
          {[
            { t: "Based in South Africa", b: "Founded by Jason Scholtz in Secunda, Mpumalanga, and working remote-first with clients anywhere." },
            { t: "Security built in", b: "HTTPS, security headers, and a security check on every launch. POPIA-aware enquiry forms." },
            { t: "Fast on every phone", b: "Mobile-first builds with compressed images and lean code, so pages load quickly." },
            { t: "Straight answers", b: "Plain-language quotes and reports. No lead guarantees, no hidden fees, no invented results." },
          ].map((x) => (
            <li key={x.t} className="rounded-[22px] bg-paper p-6">
              <p className="text-[18px] font-bold tracking-[-0.02em] text-ink">{x.t}</p>
              <p className="mt-2 text-[15px] leading-relaxed text-slate-600">{x.b}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function FaqSection() {
  const { currency } = useCurrency();
  return (
    <section id="faq" className="scroll-mt-16 bg-paper py-24 sm:py-32">
      <div className={`${wrap} grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16`}>
        <SectionHead eyebrow="FAQ" title={<>Questions, <span className="text-brand">answered.</span></>} intro={<><a className="font-semibold text-brand underline underline-offset-4" href={WHATSAPP_QUOTE_URL} target="_blank" rel="noopener noreferrer">Ask us on WhatsApp</a> if you need something else.</>} />
        <div className="reveal grid gap-3">
          {getFaqs(currency).map((f) => (
            <details key={f.q} className="group rounded-[20px] bg-white px-6 py-5">
              <summary className="flex items-center justify-between gap-6 text-[17px] font-bold tracking-[-0.01em] text-ink">
                {f.q}
                <span className="faq-icon grid h-9 w-9 shrink-0 place-items-center rounded-full bg-paper text-brand transition"><Plus className="h-4 w-4" aria-hidden="true" /></span>
              </summary>
              <p className="mt-3 pr-10 text-[16px] leading-relaxed text-slate-600">{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

export function ContactSection() {
  return (
    <section id="contact" className="relative scroll-mt-16 overflow-hidden bg-ink py-24 text-white sm:py-32">
      <div className="dot-grid absolute inset-0" aria-hidden="true" />
      <div className={`${wrap} relative grid gap-14 lg:grid-cols-2 lg:gap-20`}>
        <div className="reveal">
          <Eyebrow dark>Contact</Eyebrow>
          <h2 className="h2 mt-5">Tell us what you need <span className="text-brand-light">done.</span></h2>
          <p className="mt-5 max-w-lg text-[18px] leading-relaxed text-white/70">Book a free consultation, or send a message for a quote. AI agents are in development. Website and marketing work can start from the prices on this page.</p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row"><PrimaryBtn href={CALENDLY_URL} external>Book a Free AI Consultation</PrimaryBtn></div>
          <ul className="mt-12 grid gap-3 sm:grid-cols-2">
            <li><a href={WHATSAPP_QUOTE_URL} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 rounded-2xl bg-white/[0.06] p-4 hover:bg-white/10"><MessageCircle className="h-5 w-5 text-brand-light" aria-hidden="true" /><span><span className="block text-[12px] font-semibold uppercase tracking-[0.12em] text-white/50">WhatsApp</span><span className="font-semibold">{WHATSAPP_DISPLAY}</span></span></a></li>
            <li className="sm:col-span-2"><a href={`mailto:${EMAIL}`} className="flex items-center gap-3 rounded-2xl bg-white/[0.06] p-4 hover:bg-white/10"><Mail className="h-5 w-5 text-brand-light" aria-hidden="true" /><span className="min-w-0"><span className="block text-[12px] font-semibold uppercase tracking-[0.12em] text-white/50">Email</span><span className="block truncate font-semibold">{EMAIL}</span></span></a></li>
            <li><a href={LINKEDIN_URL} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 rounded-2xl bg-white/[0.06] p-4 hover:bg-white/10"><Linkedin className="h-5 w-5 text-brand-light" aria-hidden="true" /><span><span className="block text-[12px] font-semibold uppercase tracking-[0.12em] text-white/50">LinkedIn</span><span className="font-semibold">JScholtz Digital</span></span></a></li>
            <li><a href={GOOGLE_PROFILE_URL} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 rounded-2xl bg-white/[0.06] p-4 hover:bg-white/10"><Globe2 className="h-5 w-5 text-brand-light" aria-hidden="true" /><span><span className="block text-[12px] font-semibold uppercase tracking-[0.12em] text-white/50">Google</span><span className="font-semibold">Business profile</span></span></a></li>
          </ul>
        </div>
        <ContactForm />
      </div>
    </section>
  );
}

export function WebsiteProcess() {
  return (
    <section id="delivery" className="scroll-mt-16 bg-white py-24 sm:py-32">
      <div className={wrap}>
        <SectionHead eyebrow="Website delivery" title={<>From first call to <span className="text-brand">launch day.</span></>} intro="Five steps for a website or web app. This is separate from the AI agent process, which is still in development." />
        <ol className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-5">
          {PROCESS.map((s, i) => (
            <li key={s.title} className="reveal rounded-[22px] bg-paper p-6">
              <span className="text-[40px] font-extrabold leading-none tracking-[-0.06em] text-brand">{String(i + 1).padStart(2, "0")}</span>
              <h3 className="mt-4 text-[18px] font-bold text-ink">{s.title}</h3>
              <p className="mt-2 text-[15px] leading-relaxed text-slate-600">{s.body}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
