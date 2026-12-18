import { Shell } from "../components/SiteChrome";
import { PageHero, PrimaryBtn, SecondaryBtn } from "../components/ui";
import { CALENDLY_URL } from "../site";
import { WorkforceSection } from "../sections/blocks";

export function AgentsPage() {
  return (
    <Shell>
      <PageHero
        eyebrow="AI agents"
        title={<>An AI workforce, <span className="text-brand-light">in development.</span></>}
        intro="Five agents. Every one of them is in development. None is available to deploy, and none of them runs on this website."
      >
        <PrimaryBtn href="/#contact">Request a Quote</PrimaryBtn>
        <SecondaryBtn href={CALENDLY_URL} external>Book a Free AI Consultation</SecondaryBtn>
      </PageHero>
      <WorkforceSection detailed />
    </Shell>
  );
}
