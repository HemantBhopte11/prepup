import Link from "next/link";
import {
  ArrowRight,
  Award,
  CheckCircle2,
  Clock,
  Target,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Container } from "@/components/ui/container";
import { SectionHeader } from "@/components/ui/section-header";

const STUDENT_BENEFITS = [
  {
    title: "Save Hours Before Exams",
    description:
      "Stop jumping between broken PDFs, WhatsApp forwards, and unverified notes — every unit, paper, and answer lives in one place.",
    icon: Clock,
  },
  {
    title: "Focus on What Matters Most",
    description:
      "Priority badges and chapter frequency charts highlight topics that repeatedly appear in 7-mark university questions.",
    icon: Target,
  },
  {
    title: "Write Better-Structured Answers",
    description:
      "See clean definitions, step-by-step traces, complexity notes, and diagrams tailored to university evaluation rubrics.",
    icon: Award,
  },
] as const;

export function BenefitsAndCta() {
  return (
    <>
      {/* Benefits for Students */}
      <section className="py-16 sm:py-20">
        <Container className="space-y-12">
          <SectionHeader
            eyebrow="Student Benefits"
            title="Built for High-Clarity Last-Week Revision and Deep Semester Prep"
            description="Whether you are starting early in the semester or revising 48 hours before an exam, PrepUp keeps your study plan focused."
            align="center"
          />

          <div className="grid gap-6 md:grid-cols-3">
            {STUDENT_BENEFITS.map((benefit) => {
              const Icon = benefit.icon;
              return (
                <Card key={benefit.title} interactive>
                  <CardContent className="space-y-4 p-6">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#EEF2FF] text-[#4F46E5]">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <h3 className="font-display text-lg font-bold text-[#111B35]">
                      {benefit.title}
                    </h3>
                    <p className="text-sm leading-relaxed text-[#475569]">
                      {benefit.description}
                    </p>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </Container>
      </section>

      {/* Final CTA Section */}
      <section className="py-16 sm:py-20">
        <Container>
          <div className="relative overflow-hidden rounded-3xl bg-[#111B35] px-6 py-12 text-white shadow-xl sm:px-12 sm:py-16">
            <div
              className="pointer-events-none absolute -top-20 right-0 h-72 w-72 rounded-full bg-[#4F46E5]/30 blur-3xl"
              aria-hidden="true"
            />
            <div className="relative grid items-center gap-8 lg:grid-cols-12">
              <div className="space-y-4 lg:col-span-8">
                <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1 text-xs font-semibold text-[#A5B4FC]">
                  <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                  Free Public Access · RGPV Catalog Live
                </span>
                <h2 className="font-display text-3xl font-extrabold tracking-tight sm:text-4xl">
                  Ready to Prepare Smarter for Your Next Exam?
                </h2>
                <p className="max-w-2xl text-base text-slate-300">
                  Start exploring RGPV branches, semester subjects, chapter-wise
                  question banks, and verified PDF answers right now.
                </p>
              </div>

              <div className="flex flex-wrap gap-3 lg:col-span-4 lg:justify-end">
                <Button variant="primary" size="lg" asChild>
                  <Link href="/explore">
                    Start Exploring
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </Button>
                <Button variant="inverted" size="lg" asChild>
                  <Link href="/universities">Browse Universities</Link>
                </Button>
              </div>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
