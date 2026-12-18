import { Shell } from "../components/SiteChrome";
import { PageHero, PrimaryBtn, SecondaryBtn } from "../components/ui";
import { CALENDLY_URL } from "../site";
import { PricingSection, ServicesSection, WebsiteProcess } from "../sections/blocks";

export function TechnologyPage() {
  return (
    <Shell>
      <PageHero
        eyebrow="Technology Solutions"
        title={<>The work we deliver <span className="text-brand-light">today.</span></>}
        intro="Custom software, websites, web applications, cybersecurity for sites we look after, digital marketing, SEO, and website management. AI agents are a separate offer and are in development."
      >
        <PrimaryBtn href="/#contact">Request a Quote</PrimaryBtn>
        <SecondaryBtn href={CALENDLY_URL} external>Book a Consultation</SecondaryBtn>
      </PageHero>
      <ServicesSection showLink={false} />
      <PricingSection />
      <WebsiteProcess />
    </Shell>
  );
}
