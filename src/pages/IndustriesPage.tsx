import { Shell } from "../components/SiteChrome";
import { PageHero, PrimaryBtn } from "../components/ui";
import { IndustriesSection } from "../sections/blocks";

export function IndustriesPage() {
  return (
    <Shell>
      <PageHero
        eyebrow="Industries"
        title={<>Where we already <span className="text-brand-light">have live work.</span></>}
        intro="Medical and dental, hospitality, education and nonprofits, and logistics. Practice guides stay on their existing pages. We have not added industries without a real project."
      >
        <PrimaryBtn href="/#work">Our Work</PrimaryBtn>
      </PageHero>
      <IndustriesSection directoryLink={false} />
    </Shell>
  );
}
