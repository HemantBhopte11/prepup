import { SiteShell } from "@/components/layout/site-shell";
import { PapersArchive } from "@/components/papers/papers-archive";
import { Container } from "@/components/ui/container";
import { SectionHeader } from "@/components/ui/section-header";

export const metadata = {
  title: "Previous-Year Papers Archive",
  description:
    "Filter RGPV previous-year question papers by year, semester, branch, and subject with instant preview and PDF export.",
};

export default function PapersPage() {
  return (
    <SiteShell>
      <section className="border-b border-[#E2E8F0] bg-white py-12 sm:py-16 print:hidden">
        <Container>
          <SectionHeader
            eyebrow="Step 7 · Previous-Year Papers Archive"
            title="RGPV Previous-Year Question Papers"
            description="Filter exam papers by year, semester, branch, and subject — preview structured questions and export print-ready PDFs."
          />
        </Container>
      </section>

      <section className="py-12 sm:py-14">
        <Container>
          <PapersArchive />
        </Container>
      </section>
    </SiteShell>
  );
}
