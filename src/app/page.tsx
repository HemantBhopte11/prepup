import { BenefitsAndCta } from "@/components/home/benefits-and-cta";
import { FaqSection } from "@/components/home/faq-section";
import { HomeHero } from "@/components/home/home-hero";
import { PapersAndAnalyticsPreview } from "@/components/home/papers-and-analytics-preview";
import { WorkflowAndFeatures } from "@/components/home/workflow-and-features";
import { SiteShell } from "@/components/layout/site-shell";

export default function HomePage() {
  return (
    <SiteShell>
      <HomeHero />
      <WorkflowAndFeatures />
      <PapersAndAnalyticsPreview />
      <BenefitsAndCta />
      <FaqSection />
    </SiteShell>
  );
}
