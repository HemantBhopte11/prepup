import { SiteShell } from "@/components/layout/site-shell";
import { Container } from "@/components/ui/container";
import { SectionHeader } from "@/components/ui/section-header";
import { UniversityDirectory } from "@/components/universities/university-directory";

export const metadata = {
  title: "Explore Universities",
  description:
    "Browse universities indexed on PrepUp starting with RGPV Bhopal.",
};

export default function UniversitiesPage() {
  return (
    <SiteShell>
      <section className="border-b border-[#E2E8F0] bg-white py-12 sm:py-16">
        <Container>
          <SectionHeader
            eyebrow="Step 2 · Explore Universities"
            title="Find Your University Curriculum & Question Banks"
            description="PrepUp starts with RGPV Bhopal (CBCS Scheme) and is actively expanding to DAVV, AKTU, and VTU."
          />
        </Container>
      </section>

      <section className="py-12 sm:py-14">
        <Container>
          <UniversityDirectory />
        </Container>
      </section>
    </SiteShell>
  );
}
