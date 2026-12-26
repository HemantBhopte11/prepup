"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import {
  BarChart3,
  Calendar,
  Flame,
  Info,
  Layers,
  ShieldCheck,
} from "lucide-react";
import {
  ChapterFrequencyChart,
  type ChapterChartDatum,
} from "@/components/academic/chapter-frequency-chart";
import { PriorityBadge } from "@/components/academic/priority-badge";
import { QuestionCard } from "@/components/academic/question-card";
import { SiteShell } from "@/components/layout/site-shell";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Container } from "@/components/ui/container";
import { SectionHeader } from "@/components/ui/section-header";
import {
  CHAPTERS,
  MASTER_QUESTIONS,
  SUBJECTS,
  formatHistoricalFrequency,
  getQuestionsByChapter,
} from "@/data/catalog";
import {
  getPriorityBreakdown,
  getTopicFrequencyBreakdown,
  getYearDistribution,
} from "@/lib/ai-intelligence";
import { cn } from "@/lib/utils";
import type { PriorityLevel } from "@/types/academic";

export default function FrequencyAnalyticsPage() {
  const [selectedSubjectId, setSelectedSubjectId] = useState<string>("cs-303");
  const [priorityFilter, setPriorityFilter] = useState<"all" | PriorityLevel>(
    "all"
  );

  const scopeSubjectId =
    selectedSubjectId === "ALL" ? undefined : selectedSubjectId;

  const activeSubject =
    SUBJECTS.find((s) => s.id === selectedSubjectId) ?? SUBJECTS[0];

  const topicRows = useMemo(
    () => getTopicFrequencyBreakdown(scopeSubjectId),
    [scopeSubjectId]
  );

  const yearRows = useMemo(
    () => getYearDistribution(scopeSubjectId),
    [scopeSubjectId]
  );

  const priorityTiers = useMemo(
    () => getPriorityBreakdown(scopeSubjectId),
    [scopeSubjectId]
  );

  const chapterChartData = useMemo<ChapterChartDatum[]>(() => {
    const targetChapters = scopeSubjectId
      ? CHAPTERS.filter((c) => c.subjectId === scopeSubjectId)
      : CHAPTERS.filter((c) => c.subjectId === "cs-303");

    return targetChapters.map((ch) => {
      const chQs = getQuestionsByChapter(ch.id);
      const avgPct =
        chQs.length > 0
          ? Math.round(
              chQs.reduce(
                (acc, q) =>
                  acc +
                  formatHistoricalFrequency(
                    q.appearedInPapers,
                    q.totalAvailablePapers
                  ).pct,
                0
              ) / chQs.length
            )
          : 35;

      return {
        chapterId: ch.id,
        chapterSlug: ch.slug,
        chapterNumber: ch.number,
        title: ch.title,
        totalQuestions: chQs.length,
        highPriorityCount: ch.highPriorityCount,
        avgPaperFrequencyPct: avgPct,
      };
    });
  }, [scopeSubjectId]);

  const mostRepeatedQuestions = useMemo(() => {
    return MASTER_QUESTIONS.filter((q) => {
      if (scopeSubjectId && q.subjectId !== scopeSubjectId) return false;
      if (priorityFilter !== "all" && q.priority !== priorityFilter) return false;
      return true;
    }).sort((a, b) => b.appearedInPapers - a.appearedInPapers);
  }, [scopeSubjectId, priorityFilter]);

  const maxYearHits = Math.max(
    1,
    ...yearRows.map((y) => y.questionOccurrences)
  );

  return (
    <SiteShell>
      {/* Header */}
      <section className="border-b border-[#E2E8F0] bg-white py-12 sm:py-16">
        <Container className="space-y-6">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <SectionHeader
              eyebrow="Step 16 · Question Frequency Analytics"
              title="Historical Paper Frequency & Priority Intelligence"
              description="Inspect how often master questions, chapters, and topics appeared across indexed past exam papers — organized year by year."
            />

            <label className="space-y-1.5 lg:w-72">
              <span className="text-xs font-semibold text-[#64748B]">
                Analytics Scope
              </span>
              <select
                value={selectedSubjectId}
                onChange={(e) => setSelectedSubjectId(e.target.value)}
                className="h-11 w-full rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] px-3 text-sm font-semibold text-[#111B35]"
              >
                <option value="ALL">All Indexed RGPV Subjects</option>
                {SUBJECTS.filter((s) => s.universityId === "rgpv").map((s) => (
                  <option key={s.id} value={s.id}>
                    {s.code} · {s.name}
                  </option>
                ))}
              </select>
            </label>
          </div>

          {/* Historical Frequency Accuracy Policy Banner */}
          <div className="flex items-start gap-3 rounded-2xl border border-[#C7D2FE] bg-[#EEF2FF]/70 p-4 text-xs leading-relaxed text-[#1E1B4B] sm:text-sm">
            <ShieldCheck
              className="mt-0.5 h-5 w-5 shrink-0 text-[#4F46E5]"
              aria-hidden="true"
            />
            <p>
              <strong>Historical Frequency Standard:</strong> Metrics such as{" "}
              <code className="rounded bg-white px-1.5 py-0.5 font-mono text-xs font-semibold">
                4/5 papers (80% historical frequency)
              </code>{" "}
              measure past appearances across indexed university papers. They are
              never presented as next-exam prediction probabilities.
            </p>
          </div>
        </Container>
      </section>

      <section className="py-12 sm:py-14">
        <Container className="space-y-10">
          {/* Priority Classification Cards */}
          <div className="grid gap-4 md:grid-cols-3">
            {priorityTiers.map((tier) => (
              <Card key={tier.priority}>
                <CardContent className="space-y-3 p-5">
                  <div className="flex items-center justify-between">
                    <PriorityBadge priority={tier.priority} />
                    <span className="font-mono text-sm font-bold text-[#111B35]">
                      {tier.pct}% of bank
                    </span>
                  </div>
                  <p className="font-display text-3xl font-extrabold text-[#111B35]">
                    {tier.count}{" "}
                    <span className="text-sm font-medium text-[#64748B]">
                      {tier.count === 1 ? "question" : "questions"}
                    </span>
                  </p>
                  <p className="flex items-center gap-1.5 text-xs text-[#475569]">
                    <Info className="h-3.5 w-3.5 shrink-0 text-[#64748B]" aria-hidden="true" />
                    {tier.rule}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Chapter-wise Frequency + Year-wise Distribution */}
          <div className="grid gap-6 lg:grid-cols-12">
            <div className="lg:col-span-7">
              {chapterChartData.length > 0 && (
                <ChapterFrequencyChart
                  subjectSlug={
                    scopeSubjectId
                      ? activeSubject.slug
                      : "cs-303-data-structures"
                  }
                  data={chapterChartData}
                />
              )}
            </div>

            <Card className="lg:col-span-5">
              <CardHeader className="border-b border-[#F1F5F9]">
                <div className="flex items-center justify-between gap-2">
                  <CardTitle className="flex items-center gap-2 text-base sm:text-lg">
                    <Calendar className="h-4 w-4 text-[#4F46E5]" aria-hidden="true" />
                    Year-Wise Distribution (2020–2024)
                  </CardTitle>
                  <Badge variant="outline">Exam Sessions</Badge>
                </div>
              </CardHeader>

              <CardContent className="space-y-4 pt-5">
                {yearRows.map((row) => {
                  const pct = Math.max(
                    8,
                    Math.round((row.questionOccurrences / maxYearHits) * 100)
                  );
                  return (
                    <div key={row.year} className="space-y-1.5">
                      <div className="flex items-center justify-between text-xs">
                        <div className="flex items-center gap-2">
                          <span className="font-mono font-bold text-[#111B35]">
                            {row.year}
                          </span>
                          <span className="text-[#64748B]">
                            {row.sessions.length > 0
                              ? row.sessions.join(", ")
                              : "Indexed archive"}
                          </span>
                        </div>
                        <span className="font-mono font-semibold text-[#4F46E5]">
                          {row.questionOccurrences} hits · {row.highPriorityHits} high
                        </span>
                      </div>
                      <div className="h-2.5 w-full overflow-hidden rounded-full bg-[#E2E8F0]">
                        <div
                          className="h-full rounded-full bg-[#4F46E5]"
                          style={{ width: `${pct}%` }}
                        />
                      </div>
                    </div>
                  );
                })}
              </CardContent>
            </Card>
          </div>

          {/* Topic-wise Frequency */}
          <Card>
            <CardHeader className="border-b border-[#F1F5F9]">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <CardTitle className="flex items-center gap-2 text-base sm:text-lg">
                  <Layers className="h-4 w-4 text-[#4F46E5]" aria-hidden="true" />
                  Topic-Wise Historical Frequency ({topicRows.length})
                </CardTitle>
                <Badge variant="indigo">Ranked by Appearance %</Badge>
              </div>
            </CardHeader>
            <CardContent className="divide-y divide-[#F1F5F9] pt-2">
              {topicRows.map((t) => (
                <div
                  key={`${t.subjectId}-${t.topic}`}
                  className="grid items-center gap-3 py-3.5 sm:grid-cols-12"
                >
                  <div className="min-w-0 space-y-1 sm:col-span-5">
                    <div className="flex flex-wrap items-center gap-2">
                      <Badge variant="navy" className="font-mono text-[10px]">
                        {t.subjectCode} · U{t.chapterNumber}
                      </Badge>
                      <PriorityBadge priority={t.highestPriority} />
                    </div>
                    <Link
                      href={`/subjects/${t.subjectSlug}/chapters/${t.chapterSlug}`}
                      className="block truncate font-display text-sm font-bold text-[#111B35] hover:text-[#4F46E5]"
                    >
                      {t.topic}
                    </Link>
                  </div>

                  <div className="sm:col-span-4">
                    <div className="h-2.5 w-full overflow-hidden rounded-full bg-[#E2E8F0]">
                      <div
                        className="h-full rounded-full bg-gradient-to-r from-[#111B35] to-[#4F46E5]"
                        style={{ width: `${Math.max(8, t.frequencyPct)}%` }}
                      />
                    </div>
                  </div>

                  <div className="flex items-center justify-between text-xs sm:col-span-3 sm:justify-end sm:gap-3">
                    <span className="font-mono text-[#64748B]">
                      {t.appearedSum}/{t.totalPapersSum} papers
                    </span>
                    <span className="font-mono font-bold text-[#4F46E5]">
                      {t.frequencyPct}%
                    </span>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>

          {/* Most Repeated Questions */}
          <div className="space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h2 className="flex items-center gap-2 font-display text-2xl font-bold text-[#111B35]">
                <Flame className="h-5 w-5 text-rose-600" aria-hidden="true" />
                Most Repeated Questions ({mostRepeatedQuestions.length})
              </h2>

              <div className="flex flex-wrap items-center gap-1.5">
                {(["all", "high", "medium", "standard"] as const).map((tier) => (
                  <button
                    key={tier}
                    type="button"
                    onClick={() => setPriorityFilter(tier)}
                    className={cn(
                      "rounded-xl border px-3 py-1.5 text-xs font-semibold capitalize transition-colors",
                      priorityFilter === tier
                        ? "border-[#4F46E5] bg-[#4F46E5] text-white"
                        : "border-[#E2E8F0] bg-white text-[#475569] hover:text-[#111B35]"
                    )}
                  >
                    {tier === "all" ? "All Priorities" : tier}
                  </button>
                ))}
              </div>
            </div>

            {mostRepeatedQuestions.length === 0 ? (
              <Card>
                <CardContent className="flex items-center justify-center gap-2 py-10 text-sm text-[#64748B]">
                  <BarChart3 className="h-4 w-4 text-[#4F46E5]" aria-hidden="true" />
                  No questions match this priority tier in the selected subject.
                </CardContent>
              </Card>
            ) : (
              <div className="grid gap-5 lg:grid-cols-2">
                {mostRepeatedQuestions.map((q) => {
                  const sub = SUBJECTS.find((s) => s.id === q.subjectId);
                  return (
                    <QuestionCard
                      key={q.id}
                      question={q}
                      subjectCode={sub?.code}
                      chapterLabel={sub?.name}
                    />
                  );
                })}
              </div>
            )}
          </div>
        </Container>
      </section>
    </SiteShell>
  );
}
