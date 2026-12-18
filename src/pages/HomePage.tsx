import { Shell } from "../components/SiteChrome";
import { AboutSection, ComparisonSection, ContactSection, FaqSection, Hero, IndustriesSection, PricingSection, ProcessSection, SecuritySection, ServicesSection, WorkSection, WorkforceSection } from "../sections/blocks";

export function HomePage() {
  return (
    <Shell>
      <Hero />
      <ComparisonSection />
      <WorkforceSection />
      <ServicesSection />
      <ProcessSection />
      <PricingSection />
      <SecuritySection />
      <WorkSection />
      <IndustriesSection />
      <AboutSection />
      <FaqSection />
      <ContactSection />
    </Shell>
  );
}
