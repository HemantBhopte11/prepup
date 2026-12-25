import { ArchitectureSection } from "@/components/foundation/architecture-section";
import { BrandHero } from "@/components/foundation/brand-hero";
import { ComponentsShowcase } from "@/components/foundation/components-showcase";
import { DesignTokensSection } from "@/components/foundation/design-tokens-section";
import { SiteShell } from "@/components/layout/site-shell";

export default function HomePage() {
  return (
    <SiteShell>
      <BrandHero />
      <DesignTokensSection />
      <ComponentsShowcase />
      <ArchitectureSection />
    </SiteShell>
  );
}
