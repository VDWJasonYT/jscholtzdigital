import { Shell } from "../components/SiteChrome";
import { PageHero, PrimaryBtn, SecondaryBtn, StatusPill, wrap } from "../components/ui";
import { AGENTS } from "../data";
import { CALENDLY_URL } from "../site";

export function AgentDetailPage({ slug }: { slug: string }) {
  const agent = AGENTS.find((item) => item.slug === slug);
  if (!agent) {
    return (
      <Shell>
        <PageHero eyebrow="AI agents" title="Page not found" intro="That agent is not on this site.">
          <PrimaryBtn href="/ai-agents/">Explore AI Agents</PrimaryBtn>
        </PageHero>
      </Shell>
    );
  }
  return (
    <Shell>
      <PageHero eyebrow="AI agents" title={agent.name} intro={agent.summary}>
        <StatusPill onDark />
        <PrimaryBtn href="/#contact">Request a Quote</PrimaryBtn>
        <SecondaryBtn href={CALENDLY_URL} external>Book a Free AI Consultation</SecondaryBtn>
      </PageHero>
      <section className="bg-white py-20 sm:py-28">
        <div className={`${wrap} grid gap-8 lg:grid-cols-3`}>
          <article className="rounded-[24px] bg-paper p-7 lg:col-span-2">
            <p className="text-[13px] font-bold uppercase tracking-[0.14em] text-brand">Status: In Development</p>
            <h2 className="mt-4 text-[32px] font-extrabold tracking-[-0.03em] text-ink">Not available to deploy</h2>
            <p className="mt-4 text-[17px] leading-relaxed text-slate-600">{agent.limit}</p>
            <h3 className="mt-10 text-[22px] font-bold text-ink">What it is being designed to do</h3>
            <ul className="mt-4 grid gap-3">
              {agent.does.map((item) => <li key={item} className="rounded-2xl bg-white px-4 py-3 text-[16px] text-ink">{item}</li>)}
            </ul>
            <p className="mt-6 text-[16px] leading-relaxed text-slate-600">Suited to: {agent.suited}</p>
          </article>
          <aside className="rounded-[24px] bg-ink p-7 text-white">
            <p className="text-[13px] font-bold uppercase tracking-[0.14em] text-brand-light">Example workflow</p>
            <p className="mt-3 text-[14px] leading-relaxed text-white/70">This is an illustration of the job. It is not a live system.</p>
            <ol className="mt-6 grid gap-4">
              {agent.example.map((item, i) => (
                <li key={item} className="flex gap-3">
                  <span className="font-bold text-brand-light">0{i + 1}</span>
                  <span className="text-[15px] leading-relaxed">{item}</span>
                </li>
              ))}
            </ol>
            <a href="/ai-agents/" className="mt-8 inline-flex text-[15px] font-semibold text-brand-light">All AI agents</a>
          </aside>
        </div>
      </section>
    </Shell>
  );
}
