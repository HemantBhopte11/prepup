import { ArchitectureSection } from "@/components/foundation/architecture-section";
import { BrandHero } from "@/components/foundation/brand-hero";
import { ComponentsShowcase } from "@/components/foundation/components-showcase";
import { DesignTokensSection } from "@/components/foundation/design-tokens-section";
import { SiteShell } from "@/components/layout/site-shell";

export const metadata = {
  title: "Design System & Foundation",
  description:
    "Phase 1 PrepUp brand identity, color tokens, typography scale, and reusable UI primitives.",
};

export default function DesignSystemPage() {
  return (
    <SiteShell>
      <BrandHero />
      <DesignTokensSection />
      <ComponentsShowcase />
      <ArchitectureSection />
    </SiteShell>
  );
}
