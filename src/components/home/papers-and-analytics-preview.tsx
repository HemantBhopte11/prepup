"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, Calendar, Eye, FileText } from "lucide-react";
import { ChapterFrequencyChart } from "@/components/academic/chapter-frequency-chart";
import { QuestionCard } from "@/components/academic/question-card";
import { PaperPreviewModal } from "@/components/papers/paper-preview-modal";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Container } from "@/components/ui/container";
import { SectionHeader } from "@/components/ui/section-header";
import {
  CHAPTERS,
  MASTER_QUESTIONS,
  PYQ_PAPERS,
  formatHistoricalFrequency,
} from "@/data/catalog";
import type { PyqPaperItem } from "@/types/academic";

export function PapersAndAnalyticsPreview() {
  const [previewPaper, setPreviewPaper] = useState<PyqPaperItem | null>(null);

  const featuredPapers = PYQ_PAPERS.slice(0, 4);
  const featuredQuestions = MASTER_QUESTIONS.slice(0, 2);

  const cs303Chapters = CHAPTERS.filter((c) => c.subjectId === "cs-303").map(
    (ch) => {
      const qs = MASTER_QUESTIONS.filter((q) => q.chapterId === ch.id);
      const avgPct =
        qs.length > 0
          ? Math.round(
              qs.reduce(
                (acc, q) =>
                  acc +
                  formatHistoricalFrequency(
                    q.appearedInPapers,
                    q.totalAvailablePapers
                  ).pct,
                0
              ) / qs.length
            )
          : 40;
      return {
        chapterId: ch.id,
        chapterSlug: ch.slug,
        chapterNumber: ch.number,
        title: ch.title,
        totalQuestions: qs.length,
        highPriorityCount: ch.highPriorityCount,
        avgPaperFrequencyPct: avgPct,
      };
    }
  );

  return (
    <>
      {/* Previous-Year Question Papers Showcase */}
      <section className="py-16 sm:py-20">
        <Container className="space-y-10">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <SectionHeader
              eyebrow="Previous-Year Question Papers"
              title="Clean, Searchable PYQ Archive"
              description="Inspect official university papers year-by-year with structured question breakdowns and print-ready PDF export."
            />
            <Button variant="outline" asChild className="shrink-0 self-start sm:self-auto">
              <Link href="/papers">
                View All {PYQ_PAPERS.length} Papers
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </Button>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {featuredPapers.map((paper) => (
              <Card key={paper.id} interactive className="flex flex-col justify-between">
                <CardHeader className="space-y-2.5">
                  <div className="flex items-center justify-between gap-2">
                    <Badge variant="navy" className="font-mono">
                      {paper.subjectCode}
                    </Badge>
                    <Badge variant="outline">Sem {paper.semester}</Badge>
                  </div>
                  <CardTitle className="text-base">{paper.subjectName}</CardTitle>
                </CardHeader>

                <CardContent className="space-y-2 text-xs text-[#475569]">
                  <p className="flex items-center gap-1.5 font-medium text-[#111B35]">
                    <Calendar className="h-3.5 w-3.5 text-[#4F46E5]" aria-hidden="true" />
                    {paper.examDateLabel} ({paper.session})
                  </p>
                  <p className="flex items-center gap-1.5">
                    <FileText className="h-3.5 w-3.5 text-[#64748B]" aria-hidden="true" />
                    {paper.maxMarks} Marks · {paper.duration}
                  </p>
                </CardContent>

                <CardFooter>
                  <Button
                    type="button"
                    variant="secondary"
                    size="sm"
                    className="w-full"
                    onClick={() => setPreviewPaper(paper)}
                  >
                    <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                    Preview Paper
                  </Button>
                </CardFooter>
              </Card>
            ))}
          </div>
        </Container>
      </section>

      {/* Repeated Questions & Frequency Analytics Preview */}
      <section
        id="frequency-preview"
        className="scroll-mt-20 border-y border-[#E2E8F0] bg-white py-16 sm:py-20"
      >
        <Container className="space-y-10">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <SectionHeader
              eyebrow="Frequency Analytics Preview"
              title="Repeated Questions Ranked by Past Paper History"
              description="PrepUp tracks historical appearances across available exam papers (for example, 4/5 papers · 80% historical frequency) rather than speculating on next-exam probability."
            />
            <Button variant="primary" asChild className="shrink-0 self-start sm:self-auto">
              <Link href="/subjects/cs-303-data-structures">
                Open CS-303 Dashboard
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </Button>
          </div>

          <div className="grid gap-6 lg:grid-cols-12">
            <div className="space-y-5 lg:col-span-6">
              {featuredQuestions.map((q) => (
                <QuestionCard
                  key={q.id}
                  question={q}
                  subjectCode="CS-303"
                  chapterLabel="Data Structures"
                />
              ))}
            </div>

            <div className="lg:col-span-6">
              <ChapterFrequencyChart
                subjectSlug="cs-303-data-structures"
                data={cs303Chapters}
              />
            </div>
          </div>
        </Container>
      </section>

      <PaperPreviewModal
        paper={previewPaper}
        onClose={() => setPreviewPaper(null)}
      />
    </>
  );
}
