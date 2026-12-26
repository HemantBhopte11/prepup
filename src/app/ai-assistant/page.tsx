"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import {
  AlertCircle,
  ArrowRight,
  BookOpen,
  Compass,
  FileText,
  GitBranch,
  Printer,
  Search,
  Sparkles,
  Target,
} from "lucide-react";
import { FrequencyPill } from "@/components/academic/frequency-pill";
import { PriorityBadge } from "@/components/academic/priority-badge";
import { SiteShell } from "@/components/layout/site-shell";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Container } from "@/components/ui/container";
import { Input } from "@/components/ui/input";
import { SectionHeader } from "@/components/ui/section-header";
import { CHAPTERS, MASTER_QUESTIONS, SUBJECTS } from "@/data/catalog";
import {
  buildChapterRevisionSummary,
  findRelatedQuestions,
  getTopicCoverageGaps,
  searchQuestionsNaturalLanguage,
} from "@/lib/ai-intelligence";
import { useStudentState } from "@/lib/student-store";

const SAMPLE_NL_QUERIES = [
  "how to balance a skewed binary tree using rotations",
  "find shortest path in weighted graph without negative edges",
  "avoid partial and transitive dependency anomalies in database",
  "convert arithmetic expression using operator precedence stack",
] as const;

export default function AiAssistantPage() {
  const student = useStudentState();

  const [nlQuery, setNlQuery] = useState(
    "how to balance a skewed binary tree using rotations"
  );
  const [subjectScope, setSubjectScope] = useState<string>("ALL");
  const [relatedSourceId, setRelatedSourceId] = useState<string>(
    "q-cs303-avl-rotations"
  );
  const [summaryChapterId, setSummaryChapterId] = useState<string>("cs-303-u3");

  const searchResults = useMemo(
    () =>
      searchQuestionsNaturalLanguage(
        nlQuery,
        subjectScope === "ALL" ? undefined : subjectScope
      ),
    [nlQuery, subjectScope]
  );

  const relatedQuestions = useMemo(
    () => findRelatedQuestions(relatedSourceId, 3),
    [relatedSourceId]
  );

  const relatedSource = MASTER_QUESTIONS.find((q) => q.id === relatedSourceId);

  const coverageGaps = useMemo(
    () => getTopicCoverageGaps(student.studiedQuestionIds),
    [student.studiedQuestionIds]
  );

  const lowCoverageTopics = useMemo(
    () => coverageGaps.filter((g) => g.coveragePct < 100).slice(0, 5),
    [coverageGaps]
  );

  const recommendedImportantTopics = useMemo(
    () =>
      coverageGaps
        .slice()
        .sort((a, b) => b.historicalFreqPct - a.historicalFreqPct)
        .slice(0, 4),
    [coverageGaps]
  );

  const chapterSummary = useMemo(
    () => buildChapterRevisionSummary(summaryChapterId),
    [summaryChapterId]
  );

  return (
    <SiteShell>
      {/* Header */}
      <section className="border-b border-[#E2E8F0] bg-white py-12 sm:py-16 print:hidden">
        <Container className="space-y-4">
          <SectionHeader
            eyebrow="Step 17 · AI Search & Study Recommendations"
            title="Intelligent Question Search, Coverage Gaps & Chapter Summaries"
            description="Search concepts in plain natural language, discover related questions, spot topics with low preparation coverage, and generate structured unit revision sheets."
          />
        </Container>
      </section>

      <section className="py-12 sm:py-14">
        <Container className="space-y-10">
          {/* 1. Natural Language Search */}
          <Card className="print:hidden">
            <CardHeader className="border-b border-[#F1F5F9]">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <CardTitle className="flex items-center gap-2 text-lg">
                  <Sparkles className="h-4 w-4 text-[#4F46E5]" aria-hidden="true" />
                  Natural-Language Question Search
                </CardTitle>
                <Badge variant="indigo">Concept &amp; Synonym Expansion</Badge>
              </div>
              <CardDescription>
                Describe what you want to revise in everyday words — PrepUp
                matches concepts, algorithm behavior, and answer context.
              </CardDescription>
            </CardHeader>

            <CardContent className="space-y-5 pt-5">
              <div className="flex flex-col gap-3 sm:flex-row">
                <div className="flex-1">
                  <Input
                    type="search"
                    value={nlQuery}
                    onChange={(e) => setNlQuery(e.target.value)}
                    aria-label="Natural language question search"
                    placeholder="Ask or describe a topic, e.g. 'how to handle hash table collisions'..."
                    leadingIcon={<Search className="h-4 w-4" />}
                  />
                </div>
                <select
                  aria-label="Subject scope"
                  value={subjectScope}
                  onChange={(e) => setSubjectScope(e.target.value)}
                  className="h-11 rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] px-3 text-sm font-medium text-[#111B35]"
                >
                  <option value="ALL">All Subjects</option>
                  {SUBJECTS.filter((s) => s.universityId === "rgpv").map((s) => (
                    <option key={s.id} value={s.id}>
                      {s.code} · {s.name}
                    </option>
                  ))}
                </select>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <span className="text-xs font-semibold text-[#64748B]">
                  Try prompts:
                </span>
                {SAMPLE_NL_QUERIES.map((prompt) => (
                  <button
                    key={prompt}
                    type="button"
                    onClick={() => setNlQuery(prompt)}
                    className="rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] px-2.5 py-1 text-xs font-medium text-[#111B35] transition-colors hover:border-[#C7D2FE] hover:bg-[#EEF2FF]"
                  >
                    &ldquo;{prompt}&rdquo;
                  </button>
                ))}
              </div>

              {/* Search Results */}
              <div className="space-y-3 pt-1">
                {searchResults.length === 0 ? (
                  <p className="rounded-xl border border-[#F1F5F9] bg-[#F8FAFC] p-4 text-sm text-[#64748B]">
                    No questions matched that phrasing. Try broadening your
                    terms or selecting &ldquo;All Subjects&rdquo;.
                  </p>
                ) : (
                  searchResults.slice(0, 4).map((res) => (
                    <div
                      key={res.question.id}
                      className="flex flex-col justify-between gap-4 rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC] p-4 transition-colors hover:border-[#C7D2FE] hover:bg-white sm:flex-row sm:items-center"
                    >
                      <div className="min-w-0 space-y-2">
                        <div className="flex flex-wrap items-center gap-2">
                          {res.subject && (
                            <Badge variant="navy" className="font-mono">
                              {res.subject.code}
                            </Badge>
                          )}
                          <Badge variant="indigo">
                            {res.relevanceScore}% match
                          </Badge>
                          <PriorityBadge priority={res.question.priority} />
                        </div>

                        <Link
                          href={`/questions/${res.question.id}`}
                          className="block font-display text-base font-bold text-[#111B35] hover:text-[#4F46E5]"
                        >
                          {res.question.masterQuestion}
                        </Link>

                        <div className="flex flex-wrap items-center gap-1.5 text-[11px] text-[#64748B]">
                          {res.matchedSignals.map((sig) => (
                            <span
                              key={sig}
                              className="rounded-md bg-white px-2 py-0.5 ring-1 ring-[#E2E8F0]"
                            >
                              {sig}
                            </span>
                          ))}
                        </div>
                      </div>

                      <div className="flex shrink-0 flex-wrap gap-2">
                        <Button
                          type="button"
                          variant="outline"
                          size="sm"
                          onClick={() => setRelatedSourceId(res.question.id)}
                        >
                          Find Related
                        </Button>
                        <Button variant="primary" size="sm" asChild>
                          <Link href={`/questions/${res.question.id}`}>
                            Open Answer
                            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                          </Link>
                        </Button>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </CardContent>
          </Card>

          {/* 2. Low Preparation Coverage + Recommended Important Topics */}
          <div className="grid gap-6 lg:grid-cols-12 print:hidden">
            {/* Low Coverage Topics */}
            <Card className="lg:col-span-6">
              <CardHeader className="border-b border-[#F1F5F9]">
                <div className="flex items-center justify-between">
                  <CardTitle className="flex items-center gap-2 text-base">
                    <AlertCircle className="h-4 w-4 text-amber-600" aria-hidden="true" />
                    Topics with Low Preparation Coverage
                  </CardTitle>
                  <Badge variant="warning">Based on Studied Progress</Badge>
                </div>
                <CardDescription>
                  Unstudied syllabus topics ranked by historical exam appearance
                  frequency.
                </CardDescription>
              </CardHeader>

              <CardContent className="space-y-3 pt-4">
                {lowCoverageTopics.map((gap) => (
                  <div
                    key={`${gap.subjectId}-${gap.topic}`}
                    className="flex flex-col justify-between gap-3 rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-3.5 sm:flex-row sm:items-center"
                  >
                    <div className="min-w-0 space-y-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <Badge variant="navy" className="font-mono text-[10px]">
                          {gap.subjectCode} · Unit {gap.chapterNumber}
                        </Badge>
                        <span className="font-mono text-xs font-semibold text-amber-700">
                          {gap.coveragePct}% studied ({gap.studiedQuestions}/
                          {gap.totalQuestions})
                        </span>
                      </div>
                      <p className="truncate font-display text-sm font-bold text-[#111B35]">
                        {gap.topic}
                      </p>
                      <p className="text-xs text-[#64748B]">
                        {gap.historicalFreqPct}% historical paper frequency
                      </p>
                    </div>

                    {gap.recommendedQuestionId && (
                      <Button variant="primary" size="sm" asChild className="shrink-0">
                        <Link href={`/questions/${gap.recommendedQuestionId}`}>
                          Study Next →
                        </Link>
                      </Button>
                    )}
                  </div>
                ))}
              </CardContent>
            </Card>

            {/* Recommended Important Topics + Related Questions Finder */}
            <div className="space-y-6 lg:col-span-6">
              <Card>
                <CardHeader className="border-b border-[#F1F5F9]">
                  <CardTitle className="flex items-center gap-2 text-base">
                    <Target className="h-4 w-4 text-[#4F46E5]" aria-hidden="true" />
                    Recommended High-Impact Topics
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-2.5 pt-4">
                  {recommendedImportantTopics.map((item) => (
                    <Link
                      key={`rec-${item.subjectId}-${item.topic}`}
                      href={`/subjects/${item.subjectSlug}/chapters/${item.chapterSlug}`}
                      className="flex items-center justify-between gap-3 rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] px-3.5 py-2.5 transition-colors hover:border-[#C7D2FE] hover:bg-white"
                    >
                      <div className="min-w-0">
                        <p className="truncate text-sm font-semibold text-[#111B35]">
                          {item.topic}
                        </p>
                        <p className="text-xs text-[#64748B]">
                          {item.subjectCode} · Unit {item.chapterNumber}
                        </p>
                      </div>
                      <Badge variant="indigo" className="shrink-0 font-mono">
                        {item.historicalFreqPct}% hist freq
                      </Badge>
                    </Link>
                  ))}
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="border-b border-[#F1F5F9]">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <CardTitle className="flex items-center gap-2 text-base">
                      <GitBranch className="h-4 w-4 text-[#4F46E5]" aria-hidden="true" />
                      Related Questions Explorer
                    </CardTitle>
                    <select
                      aria-label="Select source question for related match"
                      value={relatedSourceId}
                      onChange={(e) => setRelatedSourceId(e.target.value)}
                      className="h-8 max-w-56 rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] px-2 text-xs font-medium text-[#111B35]"
                    >
                      {MASTER_QUESTIONS.map((q) => (
                        <option key={q.id} value={q.id}>
                          {q.topic}
                        </option>
                      ))}
                    </select>
                  </div>
                  {relatedSource && (
                    <CardDescription className="line-clamp-1 pt-1">
                      Related to: {relatedSource.masterQuestion}
                    </CardDescription>
                  )}
                </CardHeader>

                <CardContent className="space-y-2.5 pt-4">
                  {relatedQuestions.map((rq) => {
                    const sub = SUBJECTS.find((s) => s.id === rq.subjectId);
                    return (
                      <Link
                        key={rq.id}
                        href={`/questions/${rq.id}`}
                        className="block rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-3 transition-colors hover:border-[#C7D2FE] hover:bg-white"
                      >
                        <div className="mb-1 flex items-center justify-between gap-2">
                          <Badge variant="navy" className="font-mono text-[10px]">
                            {sub?.code ?? rq.subjectId} · {rq.topic}
                          </Badge>
                          <FrequencyPill
                            compact
                            appearedInPapers={rq.appearedInPapers}
                            totalAvailablePapers={rq.totalAvailablePapers}
                          />
                        </div>
                        <p className="line-clamp-2 text-xs font-semibold text-[#111B35]">
                          {rq.masterQuestion}
                        </p>
                      </Link>
                    );
                  })}
                </CardContent>
              </Card>
            </div>
          </div>

          {/* 3. Chapter Revision Summary Generator */}
          <Card>
            <CardHeader className="border-b border-[#F1F5F9]">
              <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <CardTitle className="flex items-center gap-2 text-lg">
                    <BookOpen className="h-4 w-4 text-[#4F46E5]" aria-hidden="true" />
                    Chapter Revision Summary Generator
                  </CardTitle>
                  <CardDescription>
                    Compile an instant exam revision brief for any indexed
                    syllabus chapter.
                  </CardDescription>
                </div>

                <div className="flex flex-wrap items-center gap-2 print:hidden">
                  <select
                    aria-label="Choose chapter for revision summary"
                    value={summaryChapterId}
                    onChange={(e) => setSummaryChapterId(e.target.value)}
                    className="h-10 rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] px-3 text-sm font-medium text-[#111B35]"
                  >
                    {CHAPTERS.map((ch) => {
                      const sub = SUBJECTS.find((s) => s.id === ch.subjectId);
                      return (
                        <option key={ch.id} value={ch.id}>
                          {sub?.code ?? ch.subjectId} · Unit {ch.number}:{" "}
                          {ch.title}
                        </option>
                      );
                    })}
                  </select>
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    onClick={() => window.print()}
                  >
                    <Printer className="h-3.5 w-3.5" aria-hidden="true" />
                    Print Summary
                  </Button>
                </div>
              </div>
            </CardHeader>

            {chapterSummary && (
              <CardContent className="space-y-6 pt-6">
                <div className="rounded-2xl border border-[#E0E7FF] bg-[#EEF2FF]/50 p-5">
                  <div className="flex flex-wrap items-center gap-2">
                    <Badge variant="navy" className="font-mono">
                      {chapterSummary.subject.code} · Unit{" "}
                      {chapterSummary.chapter.number}
                    </Badge>
                    <Badge variant="indigo">
                      {chapterSummary.totalQuestions} Master Questions Compiled
                    </Badge>
                  </div>
                  <h3 className="mt-2 font-display text-xl font-bold text-[#111B35]">
                    {chapterSummary.chapter.title}
                  </h3>
                  <p className="mt-1 text-sm text-[#475569]">
                    {chapterSummary.chapter.overview}
                  </p>
                </div>

                <div className="grid gap-6 md:grid-cols-2">
                  <div className="space-y-3">
                    <h4 className="flex items-center gap-1.5 font-display text-sm font-bold uppercase tracking-wider text-[#111B35]">
                      <Compass className="h-4 w-4 text-[#4F46E5]" aria-hidden="true" />
                      Core Revision Concepts
                    </h4>
                    {chapterSummary.coreConcepts.length === 0 ? (
                      <p className="text-sm text-[#64748B]">
                        Concepts are ready once chapter questions are added.
                      </p>
                    ) : (
                      <ul className="space-y-2.5">
                        {chapterSummary.coreConcepts.map((c) => (
                          <li
                            key={c}
                            className="rounded-xl border border-[#F1F5F9] bg-[#F8FAFC] p-3 text-xs leading-relaxed text-[#111B35] sm:text-sm"
                          >
                            {c}
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>

                  <div className="space-y-3">
                    <h4 className="flex items-center gap-1.5 font-display text-sm font-bold uppercase tracking-wider text-[#111B35]">
                      <FileText className="h-4 w-4 text-[#4F46E5]" aria-hidden="true" />
                      Priority Questions &amp; Exam Tips
                    </h4>
                    <div className="space-y-2">
                      {chapterSummary.highPriorityQuestions.map((hq) => (
                        <Link
                          key={hq.id}
                          href={`/questions/${hq.id}`}
                          className="flex items-center justify-between gap-2 rounded-xl border border-[#E2E8F0] bg-white p-3 text-xs font-semibold text-[#111B35] hover:border-[#C7D2FE]"
                        >
                          <span className="line-clamp-1">{hq.masterQuestion}</span>
                          <span className="shrink-0 font-mono text-[#4F46E5]">
                            {hq.appearedInPapers}/{hq.totalAvailablePapers}
                          </span>
                        </Link>
                      ))}
                    </div>

                    {chapterSummary.examTips.length > 0 && (
                      <div className="rounded-xl border border-emerald-200 bg-emerald-50/70 p-4">
                        <p className="text-xs font-bold text-emerald-900">
                          Key Scoring Reminders
                        </p>
                        <ul className="mt-2 space-y-1 text-xs text-emerald-950">
                          {chapterSummary.examTips.map((tip) => (
                            <li key={tip}>• {tip}</li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>
                </div>
              </CardContent>
            )}
          </Card>
        </Container>
      </section>
    </SiteShell>
  );
}
