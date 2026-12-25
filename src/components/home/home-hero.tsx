import Link from "next/link";
import {
  ArrowRight,
  BookOpenCheck,
  CheckCircle2,
  FileSearch,
  Sparkles,
} from "lucide-react";
import { AcademicSelector } from "@/components/academic/academic-selector";
import { FrequencyPill } from "@/components/academic/frequency-pill";
import { PriorityBadge } from "@/components/academic/priority-badge";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Container } from "@/components/ui/container";
import { BRAND_IDENTITY } from "@/config/brand";

export function HomeHero() {
  return (
    <section className="relative overflow-hidden border-b border-[#E2E8F0] bg-white bg-prepup-grid">
      <div
        className="pointer-events-none absolute -top-28 right-0 h-96 w-96 rounded-full bg-[#4F46E5]/10 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute bottom-0 left-0 h-72 w-72 rounded-full bg-[#111B35]/5 blur-3xl"
        aria-hidden="true"
      />

      <Container className="relative py-12 sm:py-16 lg:py-20">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Hero Copy */}
          <div className="space-y-6 lg:col-span-7">
            <div className="inline-flex flex-wrap items-center gap-2">
              <Badge variant="indigo" className="px-3 py-1">
                <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                {BRAND_IDENTITY.tagline}
              </Badge>
              <Badge variant="outline" className="px-3 py-1">
                RGPV Engineering PYQs Live
              </Badge>
            </div>

            <div className="space-y-4">
              <h1 className="font-display text-4xl font-extrabold tracking-tight text-[#111B35] sm:text-5xl lg:text-[3.5rem] lg:leading-[1.08]">
                Prepare Smarter.{" "}
                <span className="text-[#4F46E5]">Score Higher.</span>
              </h1>
              <p className="max-w-2xl text-base leading-relaxed text-[#475569] sm:text-lg">
                {BRAND_IDENTITY.heroSubheadline}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <Button variant="primary" size="lg" asChild>
                <Link href="/explore">
                  Explore RGPV Subjects
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </Button>
              <Button variant="outline" size="lg" asChild>
                <Link href="/papers">
                  <FileSearch className="h-4 w-4 text-[#4F46E5]" aria-hidden="true" />
                  Browse PYQ Archive
                </Link>
              </Button>
            </div>

            <div className="grid grid-cols-3 gap-4 border-t border-[#E2E8F0] pt-5">
              <div>
                <p className="font-display text-xl font-extrabold text-[#111B35] sm:text-2xl">
                  140+
                </p>
                <p className="text-xs text-[#64748B]">RGPV Papers Indexed</p>
              </div>
              <div>
                <p className="font-display text-xl font-extrabold text-[#111B35] sm:text-2xl">
                  5+ Years
                </p>
                <p className="text-xs text-[#64748B]">2020–2024 Exam Sessions</p>
              </div>
              <div>
                <p className="font-display text-xl font-extrabold text-[#111B35] sm:text-2xl">
                  100%
                </p>
                <p className="text-xs text-[#64748B]">Topic-Mapped Answers</p>
              </div>
            </div>
          </div>

          {/* Right Product Snapshot Card */}
          <div className="lg:col-span-5">
            <Card className="overflow-hidden border-[#E2E8F0] bg-white shadow-card-hover">
              <div className="flex items-center justify-between border-b border-[#E2E8F0] bg-[#111B35] px-5 py-3.5 text-white">
                <div className="flex items-center gap-2">
                  <BookOpenCheck className="h-4 w-4 text-[#818CF8]" aria-hidden="true" />
                  <span className="font-display text-xs font-bold tracking-wide">
                    RGPV · CSE · SEM 3 · CS-303
                  </span>
                </div>
                <span className="rounded-full bg-[#4F46E5] px-2.5 py-0.5 text-[11px] font-semibold">
                  Sample Insight
                </span>
              </div>

              <CardContent className="space-y-4 p-5 sm:p-6">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <PriorityBadge priority="high" />
                  <span className="font-mono text-xs font-semibold text-[#111B35]">
                    7 Marks · Unit 3
                  </span>
                </div>

                <h2 className="font-display text-base font-bold leading-snug text-[#111B35]">
                  Explain AVL Tree rotations (LL, RR, LR, and RL) with suitable
                  insertion examples.
                </h2>

                <FrequencyPill appearedInPapers={4} totalAvailablePapers={5} />

                <div className="space-y-2 rounded-xl border border-[#F1F5F9] bg-[#F8FAFC] p-3.5 text-xs text-[#475569]">
                  <p className="flex items-center gap-2 font-semibold text-[#111B35]">
                    <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600" aria-hidden="true" />
                    Includes verified answer, 4 paper variations &amp; rotation diagram
                  </p>
                  <p>Asked in: Dec 2024, May 2023, Dec 2022, Nov 2020</p>
                </div>

                <Button variant="secondary" size="md" className="w-full" asChild>
                  <Link href="/questions/q-cs303-avl-rotations">
                    Inspect Full Question &amp; Answer
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Section 4: University / Branch / Semester / Subject Search Selector */}
        <div className="mt-10 sm:mt-12">
          <AcademicSelector variant="compact" />
        </div>
      </Container>
    </section>
  );
}
