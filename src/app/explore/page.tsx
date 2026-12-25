import { Suspense } from "react";
import { AcademicSelector } from "@/components/academic/academic-selector";
import { SiteShell } from "@/components/layout/site-shell";
import { Container } from "@/components/ui/container";
import { SectionHeader } from "@/components/ui/section-header";

export const metadata = {
  title: "Academic Selection",
  description:
    "Navigate cleanly from University → Branch → Semester → Subject on PrepUp.",
};

async function ExploreContent({
  searchParams,
}: {
  searchParams: Promise<{ university?: string; branch?: string; semester?: string }>;
}) {
  const sp = await searchParams;
  const parsedSemester = sp.semester ? Number(sp.semester) : 3;

  return (
    <AcademicSelector
      variant="full"
      initialUniversityId={sp.university || "rgpv"}
      initialBranchId={sp.branch || "cse"}
      initialSemester={Number.isFinite(parsedSemester) ? parsedSemester : 3}
    />
  );
}

export default function ExplorePage({
  searchParams,
}: {
  searchParams: Promise<{ university?: string; branch?: string; semester?: string }>;
}) {
  return (
    <SiteShell>
      <section className="border-b border-[#E2E8F0] bg-white py-12 sm:py-16">
        <Container>
          <SectionHeader
            eyebrow="Step 3 · Academic Navigation Flow"
            title="University → Branch → Semester → Subject"
            description="Follow the four-step curriculum path below to open your Subject Dashboard, view chapter frequency analytics, and study exam-ready answers."
          />
        </Container>
      </section>

      <section className="py-12 sm:py-14">
        <Container>
          <Suspense
            fallback={
              <div className="rounded-2xl border border-[#E2E8F0] bg-white p-8 text-sm text-[#64748B]">
                Loading academic selector...
              </div>
            }
          >
            <ExploreContent searchParams={searchParams} />
          </Suspense>
        </Container>
      </section>
    </SiteShell>
  );
}
