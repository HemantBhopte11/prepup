import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  Calendar,
  CheckCircle2,
  ChevronRight,
  FileText,
  Lightbulb,
} from "lucide-react";
import { BookmarkButton } from "@/components/academic/bookmark-button";
import { DiagramRenderer } from "@/components/academic/diagram-renderer";
import { FrequencyPill } from "@/components/academic/frequency-pill";
import { PrintAnswerButton } from "@/components/academic/print-answer-button";
import { PriorityBadge } from "@/components/academic/priority-badge";
import { SiteShell } from "@/components/layout/site-shell";
import { QuestionVisitTracker } from "@/components/student/activity-tracker";
import { StudiedButton } from "@/components/student/studied-button";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Container } from "@/components/ui/container";
import {
  CHAPTERS,
  MASTER_QUESTIONS,
  getQuestionById,
  getQuestionsBySubject,
  getSubjectById,
} from "@/data/catalog";
import { findRelatedQuestions } from "@/lib/ai-intelligence";

export function generateStaticParams() {
  return MASTER_QUESTIONS.map((q) => ({ questionId: q.id }));
}

export default async function QuestionAnswerPage({
  params,
}: {
  params: Promise<{ questionId: string }>;
}) {
  const { questionId } = await params;
  const question = getQuestionById(questionId);
  if (!question) notFound();

  const subject = getSubjectById(question.subjectId);
  const chapter = CHAPTERS.find((c) => c.id === question.chapterId);
  const subjectQuestions = getQuestionsBySubject(question.subjectId);
  const currentIdx = subjectQuestions.findIndex((q) => q.id === question.id);
  const nextQuestion =
    currentIdx >= 0 && currentIdx + 1 < subjectQuestions.length
      ? subjectQuestions[currentIdx + 1]
      : null;
  const relatedQuestions = findRelatedQuestions(question.id, 3);

  const markdownContent = [
    `# ${subject ? `${subject.code}: ${subject.name}` : "PrepUp"} — Exam-Ready Answer`,
    `**Question (${question.marks} Marks):** ${question.masterQuestion}`,
    `**Years Asked:** ${question.yearsAsked.join(", ")}`,
    ``,
    `## Executive Summary`,
    question.answerSummary,
    ``,
    ...question.answerSections.flatMap((s) => [
      `## ${s.heading}`,
      s.body,
      ...(s.bullets ? s.bullets.map((b) => `- ${b}`) : []),
      ...(s.code ? ["```", s.code, "```"] : []),
      ``,
    ]),
    `## Key Scoring Tips`,
    ...question.keyTakeaways.map((t) => `- ${t}`),
  ].join("\n");

  return (
    <SiteShell>
      <QuestionVisitTracker questionId={question.id} />
      <article className="py-8 sm:py-12 print:py-0">
        <Container size="narrow" className="space-y-8">
          {/* Print-only header for exported PDFs */}
          <div className="hidden border-b border-[#CBD5E1] pb-3 print:block">
            <p className="font-display text-sm font-bold text-[#111B35]">
              PrepUp — Study Smart. Score Better.
            </p>
            <p className="font-mono text-xs text-[#475569]">
              {subject ? `${subject.code} (${subject.name})` : ""}
              {chapter ? ` · Unit ${chapter.number}: ${chapter.title}` : ""}
            </p>
          </div>

          {/* Breadcrumbs + Actions */}
          <div className="flex flex-wrap items-center justify-between gap-3 print:hidden">
            <nav
              aria-label="Breadcrumb"
              className="flex flex-wrap items-center gap-1.5 text-xs font-medium text-[#64748B]"
            >
              <Link href="/explore" className="hover:text-[#111B35]">
                Explorer
              </Link>
              {subject && (
                <>
                  <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
                  <Link
                    href={`/subjects/${subject.slug}`}
                    className="hover:text-[#111B35]"
                  >
                    {subject.code}
                  </Link>
                </>
              )}
              {subject && chapter && (
                <>
                  <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
                  <Link
                    href={`/subjects/${subject.slug}/chapters/${chapter.slug}`}
                    className="hover:text-[#111B35]"
                  >
                    Unit {chapter.number}
                  </Link>
                </>
              )}
              <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
              <span className="font-semibold text-[#111B35]">
                Master Answer
              </span>
            </nav>

            <div className="flex flex-wrap items-center gap-2">
              <StudiedButton questionId={question.id} />
              <BookmarkButton questionId={question.id} />
              <PrintAnswerButton
                questionId={question.id}
                markdownExport={{
                  filename: `${question.id}.md`,
                  content: markdownContent,
                }}
              />
            </div>
          </div>

          {/* Master Question Card */}
          <Card className="overflow-hidden border-[#E2E8F0] print:border-[#CBD5E1]">
            <div className="border-b border-[#E2E8F0] bg-[#111B35] px-6 py-4 text-white print:bg-white print:text-[#111B35]">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex flex-wrap items-center gap-2">
                  {subject && (
                    <span className="rounded-md bg-white/15 px-2.5 py-0.5 font-mono text-xs font-semibold">
                      {subject.code} · {subject.name}
                    </span>
                  )}
                  <span className="rounded-md bg-[#4F46E5] px-2.5 py-0.5 font-mono text-xs font-semibold text-white">
                    {question.marks} Marks
                  </span>
                </div>
                <span className="inline-flex items-center gap-1.5 text-xs font-medium text-emerald-300 print:text-emerald-700">
                  <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                  {question.answerStatus} Answer
                </span>
              </div>
            </div>

            <CardContent className="space-y-5 p-6 sm:p-8">
              <div className="flex flex-wrap items-center gap-2">
                <PriorityBadge priority={question.priority} />
                {chapter && (
                  <Badge variant="outline">
                    Unit {chapter.number} · {question.topic}
                  </Badge>
                )}
              </div>

              <h1 className="font-display text-2xl font-extrabold leading-snug tracking-tight text-[#111B35] sm:text-3xl">
                {question.masterQuestion}
              </h1>

              <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-4">
                <FrequencyPill
                  appearedInPapers={question.appearedInPapers}
                  totalAvailablePapers={question.totalAvailablePapers}
                />
                <div className="flex flex-wrap items-center gap-1.5">
                  <span className="mr-1 inline-flex items-center gap-1 text-xs font-medium text-[#64748B]">
                    <Calendar className="h-3.5 w-3.5 text-[#4F46E5]" aria-hidden="true" />
                    Years Asked:
                  </span>
                  {question.yearsAsked.map((year) => (
                    <Badge key={year} variant="outline" className="font-mono text-[11px]">
                      {year}
                    </Badge>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Original Paper Variations */}
          <Card>
            <CardHeader className="border-b border-[#F1F5F9]">
              <CardTitle className="flex items-center gap-2 text-base sm:text-lg">
                <FileText className="h-4 w-4 text-[#4F46E5]" aria-hidden="true" />
                Original Question Variations ({question.variations.length})
              </CardTitle>
            </CardHeader>
            <CardContent className="divide-y divide-[#F1F5F9] pt-2">
              {question.variations.map((v, idx) => (
                <div key={`${v.year}-${idx}`} className="space-y-1.5 py-4">
                  <div className="flex flex-wrap items-center gap-2">
                    <Badge variant="indigo" className="font-mono">
                      {v.session} {v.year}
                    </Badge>
                    <span className="font-mono text-xs text-[#64748B]">
                      {v.marks} Marks
                    </span>
                  </div>
                  <p className="text-sm leading-relaxed text-[#111B35]">
                    &ldquo;{v.wording}&rdquo;
                  </p>
                </div>
              ))}
            </CardContent>
          </Card>

          {/* Exam-Ready Answer */}
          <Card>
            <CardHeader className="border-b border-[#F1F5F9]">
              <CardTitle className="text-lg sm:text-xl">
                Exam-Ready Answer
              </CardTitle>
            </CardHeader>

            <CardContent className="space-y-7 pt-6">
              <div className="rounded-xl border border-[#E0E7FF] bg-[#EEF2FF]/50 p-4 text-sm leading-relaxed font-medium text-[#111B35]">
                {question.answerSummary}
              </div>

              {question.diagram && (
                <div className="print-avoid-break">
                  <DiagramRenderer
                    kind={question.diagram.kind}
                    title={question.diagram.title}
                    caption={question.diagram.caption}
                  />
                </div>
              )}

              <div className="space-y-6">
                {question.answerSections.map((section) => (
                  <section key={section.heading} className="space-y-2.5">
                    <h2 className="font-display text-base font-bold text-[#111B35] sm:text-lg">
                      {section.heading}
                    </h2>
                    <p className="text-sm leading-relaxed text-[#475569] sm:text-base">
                      {section.body}
                    </p>
                    {section.bullets && (
                      <ul className="space-y-2 pl-1">
                        {section.bullets.map((bullet) => (
                          <li
                            key={bullet}
                            className="flex items-start gap-2.5 text-sm leading-relaxed text-[#111B35]"
                          >
                            <span
                              className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#4F46E5]"
                              aria-hidden="true"
                            />
                            <span>{bullet}</span>
                          </li>
                        ))}
                      </ul>
                    )}
                    {section.code && (
                      <pre className="print-avoid-break overflow-x-auto rounded-xl border border-[#1E2B4D] bg-[#111B35] p-4 font-mono text-xs leading-relaxed text-slate-100">
                        <code>{section.code}</code>
                      </pre>
                    )}
                  </section>
                ))}
              </div>

              {/* Exam Scoring Takeaways */}
              <div className="print-avoid-break rounded-2xl border border-emerald-200 bg-emerald-50/70 p-5">
                <h3 className="flex items-center gap-2 font-display text-sm font-bold text-emerald-900">
                  <Lightbulb className="h-4 w-4 text-emerald-700" aria-hidden="true" />
                  Key Scoring Tips for Full Marks
                </h3>
                <ul className="mt-2.5 space-y-1.5 text-sm text-emerald-950">
                  {question.keyTakeaways.map((tip) => (
                    <li key={tip}>• {tip}</li>
                  ))}
                </ul>
              </div>
            </CardContent>
          </Card>

          {/* Related Questions */}
          {relatedQuestions.length > 0 && (
            <Card className="print:hidden">
              <CardHeader className="border-b border-[#F1F5F9]">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <CardTitle className="text-base sm:text-lg">
                    Related Master Questions
                  </CardTitle>
                  <Link
                    href="/ai-assistant"
                    className="text-xs font-semibold text-[#4F46E5] hover:underline"
                  >
                    Open AI Study Hub →
                  </Link>
                </div>
              </CardHeader>
              <CardContent className="space-y-3 pt-4">
                {relatedQuestions.map((rq) => (
                  <Link
                    key={rq.id}
                    href={`/questions/${rq.id}`}
                    className="flex flex-col justify-between gap-2 rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-3.5 transition-colors hover:border-[#C7D2FE] hover:bg-white sm:flex-row sm:items-center"
                  >
                    <div className="min-w-0 space-y-1">
                      <span className="font-mono text-[11px] font-semibold text-[#4F46E5]">
                        {rq.topic} · {rq.marks} Marks
                      </span>
                      <p className="line-clamp-1 text-sm font-semibold text-[#111B35]">
                        {rq.masterQuestion}
                      </p>
                    </div>
                    <FrequencyPill
                      compact
                      appearedInPapers={rq.appearedInPapers}
                      totalAvailablePapers={rq.totalAvailablePapers}
                    />
                  </Link>
                ))}
              </CardContent>
            </Card>
          )}

          {/* Bottom Navigation */}
          <div className="flex flex-wrap items-center justify-between gap-3 print:hidden">
            {subject && chapter ? (
              <Button variant="outline" asChild>
                <Link href={`/subjects/${subject.slug}/chapters/${chapter.slug}`}>
                  <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                  Back to Chapter
                </Link>
              </Button>
            ) : (
              <Button variant="outline" asChild>
                <Link href="/explore">Back to Explorer</Link>
              </Button>
            )}

            {nextQuestion && (
              <Button variant="primary" asChild>
                <Link href={`/questions/${nextQuestion.id}`}>
                  Next Question
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </Button>
            )}
          </div>
        </Container>
      </article>
    </SiteShell>
  );
}
