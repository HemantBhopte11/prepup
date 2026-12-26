"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ArrowRight,
  BookOpen,
  Bookmark,
  CheckCircle2,
  Flame,
  GraduationCap,
  PlayCircle,
  Search,
  Sparkles,
} from "lucide-react";
import { FrequencyPill } from "@/components/academic/frequency-pill";
import { PriorityBadge } from "@/components/academic/priority-badge";
import { StudentPortalShell } from "@/components/student/student-portal-shell";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import {
  BRANCHES,
  CHAPTERS,
  MASTER_QUESTIONS,
  SUBJECTS,
  UNIVERSITIES,
} from "@/data/catalog";
import { getTopicCoverageGaps } from "@/lib/ai-intelligence";
import { useStudentState } from "@/lib/student-store";

export default function StudentDashboardPage() {
  const router = useRouter();
  const student = useStudentState();
  const [quickQuery, setQuickQuery] = useState("");

  const university = UNIVERSITIES.find(
    (u) => u.id === student.profile.universityId
  );
  const branch = BRANCHES.find((b) => b.id === student.profile.branchId);

  const semesterSubjects = useMemo(
    () =>
      SUBJECTS.filter(
        (s) =>
          s.universityId === student.profile.universityId &&
          s.branchId === student.profile.branchId &&
          s.semester === student.profile.semester
      ),
    [student.profile]
  );

  const fallbackSubjects =
    semesterSubjects.length > 0 ? semesterSubjects : SUBJECTS.slice(0, 3);

  const activeSubjectIds = useMemo(
    () => new Set(fallbackSubjects.map((s) => s.id)),
    [fallbackSubjects]
  );

  const activeQuestions = useMemo(
    () => MASTER_QUESTIONS.filter((q) => activeSubjectIds.has(q.subjectId)),
    [activeSubjectIds]
  );

  const studiedCount = activeQuestions.filter((q) =>
    student.studiedQuestionIds.includes(q.id)
  ).length;
  const progressPct =
    activeQuestions.length > 0
      ? Math.round((studiedCount / activeQuestions.length) * 100)
      : 0;

  const recentSubjectCards = useMemo(() => {
    const resolved = student.recentSubjects
      .map((entry) => SUBJECTS.find((s) => s.slug === entry.slug))
      .filter((s): s is (typeof SUBJECTS)[number] => Boolean(s));
    return resolved.length > 0 ? resolved.slice(0, 3) : fallbackSubjects.slice(0, 3);
  }, [student.recentSubjects, fallbackSubjects]);

  const continueSubject = recentSubjectCards[0] ?? SUBJECTS[0];
  const continueChapter =
    CHAPTERS.find((c) => c.subjectId === continueSubject.id) ?? CHAPTERS[0];

  const importantChapters = useMemo(
    () =>
      CHAPTERS.filter((c) => activeSubjectIds.has(c.subjectId))
        .sort((a, b) => b.highPriorityCount - a.highPriorityCount)
        .slice(0, 4),
    [activeSubjectIds]
  );

  const bookmarkedQuestions = useMemo(
    () =>
      MASTER_QUESTIONS.filter((q) =>
        student.bookmarkedQuestionIds.includes(q.id)
      ),
    [student.bookmarkedQuestionIds]
  );

  const lowCoverageGaps = useMemo(
    () =>
      getTopicCoverageGaps(student.studiedQuestionIds)
        .filter((g) => g.coveragePct < 100)
        .slice(0, 3),
    [student.studiedQuestionIds]
  );

  const liveQuickMatches = useMemo(() => {
    const q = quickQuery.trim().toLowerCase();
    if (!q) return [];
    return MASTER_QUESTIONS.filter(
      (item) =>
        item.masterQuestion.toLowerCase().includes(q) ||
        item.topic.toLowerCase().includes(q)
    ).slice(0, 3);
  }, [quickQuery]);

  function handleQuickSearch(event: React.FormEvent) {
    event.preventDefault();
    const q = quickQuery.trim();
    router.push(q ? `/search?q=${encodeURIComponent(q)}` : "/search");
  }

  return (
    <StudentPortalShell>
      <div className="space-y-8">
        {/* Welcome + Academic Context + Quick Search */}
        <Card className="overflow-hidden border-[#E2E8F0]">
          <div className="bg-[#111B35] p-6 text-white sm:p-8">
            <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
              <div className="space-y-2">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1 text-xs font-semibold text-[#A5B4FC]">
                    <GraduationCap className="h-3.5 w-3.5" aria-hidden="true" />
                    {university?.shortName ?? "RGPV"} ·{" "}
                    {branch?.name ?? "Computer Science Engineering"} · Sem{" "}
                    {student.profile.semester}
                  </span>
                  {!student.profile.emailVerified && (
                    <Link
                      href="/verify-email"
                      className="rounded-full bg-amber-400/20 px-2.5 py-0.5 text-xs font-semibold text-amber-200 hover:bg-amber-400/30"
                    >
                      Verify Email →
                    </Link>
                  )}
                </div>

                <h1 className="font-display text-2xl font-extrabold tracking-tight sm:text-3xl">
                  Welcome back, {student.profile.name}
                </h1>
                <p className="text-sm text-slate-300">
                  Target Session: {student.profile.targetExamSession} ·{" "}
                  <Link
                    href="/dashboard/settings"
                    className="font-semibold text-[#A5B4FC] hover:underline"
                  >
                    Update academic track
                  </Link>
                </p>
              </div>

              {/* Quick Search */}
              <form
                onSubmit={handleQuickSearch}
                className="flex w-full gap-2 lg:max-w-sm"
              >
                <Input
                  type="search"
                  value={quickQuery}
                  onChange={(e) => setQuickQuery(e.target.value)}
                  aria-label="Quick search across subjects and questions"
                  placeholder="Quick search topics, AVL, CS-303..."
                  leadingIcon={<Search className="h-4 w-4" />}
                  className="bg-white"
                />
                <Button type="submit" variant="primary" className="shrink-0">
                  Search
                </Button>
              </form>
            </div>

            {liveQuickMatches.length > 0 && (
              <div className="mt-4 space-y-1.5 rounded-xl border border-white/15 bg-white/10 p-3">
                <p className="text-[11px] font-semibold uppercase tracking-wider text-[#A5B4FC]">
                  Instant Matches
                </p>
                {liveQuickMatches.map((m) => (
                  <Link
                    key={m.id}
                    href={`/questions/${m.id}`}
                    className="flex items-center justify-between gap-2 rounded-lg px-2.5 py-1.5 text-xs text-white transition-colors hover:bg-white/10"
                  >
                    <span className="truncate">{m.masterQuestion}</span>
                    <span className="shrink-0 font-mono text-[#A5B4FC]">
                      Open →
                    </span>
                  </Link>
                ))}
              </div>
            )}
          </div>

          {/* Study Progress & Continue Studying Strip */}
          <CardContent className="grid gap-6 p-6 md:grid-cols-12">
            {/* Study Progress */}
            <div className="space-y-3 md:col-span-6">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold uppercase tracking-wider text-[#64748B]">
                  Semester Study Progress
                </span>
                <span className="font-mono text-sm font-bold text-[#4F46E5]">
                  {progressPct}%
                </span>
              </div>
              <div className="h-3 w-full overflow-hidden rounded-full bg-[#E2E8F0]">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-[#4F46E5] to-emerald-500 transition-all duration-300"
                  style={{ width: `${Math.max(4, progressPct)}%` }}
                />
              </div>
              <p className="text-xs text-[#475569]">
                <strong>{studiedCount}</strong> of{" "}
                <strong>{activeQuestions.length}</strong> master questions marked
                studied across your current semester subjects ·{" "}
                <strong>{student.notes.length}</strong> notes saved
              </p>
            </div>

            {/* Continue Studying */}
            <div className="flex flex-col justify-between gap-3 rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC] p-4 md:col-span-6">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#4F46E5]">
                    <PlayCircle className="h-3.5 w-3.5" aria-hidden="true" />
                    Continue Studying
                  </span>
                  <h2 className="mt-1 font-display text-base font-bold text-[#111B35]">
                    {continueSubject.code} · {continueSubject.name}
                  </h2>
                  {continueChapter && (
                    <p className="text-xs text-[#475569]">
                      Unit {continueChapter.number}: {continueChapter.title}
                    </p>
                  )}
                </div>
                <Button variant="primary" size="sm" asChild className="shrink-0">
                  <Link
                    href={
                      continueChapter
                        ? `/subjects/${continueSubject.slug}/chapters/${continueChapter.slug}`
                        : `/subjects/${continueSubject.slug}`
                    }
                  >
                    Resume
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Recently Viewed Subjects */}
        <section className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="font-display text-xl font-bold text-[#111B35]">
              Recently Viewed Subjects
            </h2>
            <Link
              href="/explore"
              className="text-xs font-semibold text-[#4F46E5] hover:underline"
            >
              Browse All Subjects →
            </Link>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {recentSubjectCards.map((sub) => {
              const subQs = MASTER_QUESTIONS.filter((q) => q.subjectId === sub.id);
              const subDone = subQs.filter((q) =>
                student.studiedQuestionIds.includes(q.id)
              ).length;
              return (
                <Card key={sub.id} interactive>
                  <CardHeader className="pb-3">
                    <div className="flex items-center justify-between">
                      <Badge variant="navy" className="font-mono">
                        {sub.code}
                      </Badge>
                      <Badge variant="outline">Sem {sub.semester}</Badge>
                    </div>
                    <CardTitle className="pt-2 text-base">{sub.name}</CardTitle>
                    <CardDescription className="text-xs">
                      {subDone}/{subQs.length} questions studied
                    </CardDescription>
                  </CardHeader>
                  <CardFooter>
                    <span className="text-xs text-[#64748B]">
                      {sub.totalPapersIndexed} papers indexed
                    </span>
                    <Button variant="secondary" size="sm" asChild>
                      <Link href={`/subjects/${sub.slug}`}>Open →</Link>
                    </Button>
                  </CardFooter>
                </Card>
              );
            })}
          </div>
        </section>

        {/* Bookmarked Questions & Important Chapters */}
        <div className="grid gap-6 lg:grid-cols-12">
          {/* Bookmarked Questions */}
          <Card className="lg:col-span-6">
            <CardHeader className="border-b border-[#F1F5F9]">
              <div className="flex items-center justify-between">
                <CardTitle className="flex items-center gap-2 text-base">
                  <Bookmark className="h-4 w-4 text-[#4F46E5]" aria-hidden="true" />
                  Bookmarked Questions ({bookmarkedQuestions.length})
                </CardTitle>
                <Link
                  href="/dashboard/bookmarks"
                  className="text-xs font-semibold text-[#4F46E5] hover:underline"
                >
                  Manage All
                </Link>
              </div>
            </CardHeader>
            <CardContent className="space-y-3 pt-4">
              {bookmarkedQuestions.length === 0 ? (
                <div className="rounded-xl border border-[#F1F5F9] bg-[#F8FAFC] p-5 text-center text-sm text-[#64748B]">
                  <p>No bookmarked questions yet.</p>
                  <Button variant="outline" size="sm" className="mt-3" asChild>
                    <Link href="/subjects/cs-303-data-structures">
                      Browse CS-303 Questions
                    </Link>
                  </Button>
                </div>
              ) : (
                bookmarkedQuestions.slice(0, 3).map((q) => (
                  <Link
                    key={q.id}
                    href={`/questions/${q.id}`}
                    className="block rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-3.5 transition-colors hover:border-[#C7D2FE] hover:bg-white"
                  >
                    <div className="mb-1.5 flex items-center justify-between gap-2">
                      <PriorityBadge priority={q.priority} />
                      <span className="font-mono text-xs text-[#64748B]">
                        {q.marks} Marks
                      </span>
                    </div>
                    <p className="line-clamp-2 text-sm font-semibold text-[#111B35]">
                      {q.masterQuestion}
                    </p>
                    <div className="mt-2">
                      <FrequencyPill
                        compact
                        appearedInPapers={q.appearedInPapers}
                        totalAvailablePapers={q.totalAvailablePapers}
                      />
                    </div>
                  </Link>
                ))
              )}
            </CardContent>
          </Card>

          {/* Important Chapters */}
          <Card className="lg:col-span-6">
            <CardHeader className="border-b border-[#F1F5F9]">
              <div className="flex items-center justify-between">
                <CardTitle className="flex items-center gap-2 text-base">
                  <Flame className="h-4 w-4 text-rose-600" aria-hidden="true" />
                  Important Chapters
                </CardTitle>
                <Badge variant="indigo">High Priority</Badge>
              </div>
            </CardHeader>
            <CardContent className="space-y-3 pt-4">
              {importantChapters.map((ch) => {
                const sub = SUBJECTS.find((s) => s.id === ch.subjectId);
                if (!sub) return null;
                return (
                  <Link
                    key={ch.id}
                    href={`/subjects/${sub.slug}/chapters/${ch.slug}`}
                    className="flex items-center justify-between gap-3 rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-3.5 transition-colors hover:border-[#C7D2FE] hover:bg-white"
                  >
                    <div className="min-w-0 space-y-1">
                      <div className="flex items-center gap-2">
                        <Badge variant="navy" className="font-mono text-[10px]">
                          {sub.code} · Unit {ch.number}
                        </Badge>
                        <span className="text-xs font-semibold text-rose-600">
                          {ch.highPriorityCount} high-priority
                        </span>
                      </div>
                      <p className="truncate text-sm font-semibold text-[#111B35]">
                        {ch.title}
                      </p>
                    </div>
                    <ArrowRight
                      className="h-4 w-4 shrink-0 text-[#4F46E5]"
                      aria-hidden="true"
                    />
                  </Link>
                );
              })}

              <div className="flex items-center justify-between rounded-xl border border-emerald-200 bg-emerald-50/70 px-3.5 py-2.5 text-xs text-emerald-900">
                <span className="inline-flex items-center gap-1.5 font-medium">
                  <CheckCircle2 className="h-4 w-4 text-emerald-700" aria-hidden="true" />
                  {student.recentQuestions.length} recently studied questions logged
                </span>
                <Link
                  href="/dashboard/history"
                  className="font-semibold text-emerald-800 hover:underline"
                >
                  History →
                </Link>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Low-Coverage AI Recommendations */}
        {lowCoverageGaps.length > 0 && (
          <Card className="border-[#C7D2FE] bg-[#EEF2FF]/35">
            <CardHeader className="border-b border-[#E0E7FF]">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <CardTitle className="flex items-center gap-2 text-base">
                  <Sparkles className="h-4 w-4 text-[#4F46E5]" aria-hidden="true" />
                  Low-Coverage Topics Recommended Next
                </CardTitle>
                <div className="flex items-center gap-3 text-xs font-semibold">
                  <Link href="/analytics" className="text-[#4F46E5] hover:underline">
                    Frequency Analytics
                  </Link>
                  <Link href="/ai-assistant" className="text-[#4F46E5] hover:underline">
                    Open AI Study Hub →
                  </Link>
                </div>
              </div>
            </CardHeader>
            <CardContent className="grid gap-3 pt-4 md:grid-cols-3">
              {lowCoverageGaps.map((gap) => (
                <Link
                  key={`${gap.subjectId}-${gap.topic}`}
                  href={
                    gap.recommendedQuestionId
                      ? `/questions/${gap.recommendedQuestionId}`
                      : `/subjects/${gap.subjectSlug}/chapters/${gap.chapterSlug}`
                  }
                  className="rounded-xl border border-[#E2E8F0] bg-white p-3.5 transition-all hover:border-[#4F46E5]"
                >
                  <div className="flex items-center justify-between gap-2">
                    <Badge variant="navy" className="font-mono text-[10px]">
                      {gap.subjectCode} · U{gap.chapterNumber}
                    </Badge>
                    <span className="font-mono text-[11px] font-semibold text-amber-700">
                      {gap.coveragePct}% studied
                    </span>
                  </div>
                  <p className="mt-2 line-clamp-1 font-display text-sm font-bold text-[#111B35]">
                    {gap.topic}
                  </p>
                  <p className="mt-1 text-xs text-[#64748B]">
                    {gap.historicalFreqPct}% historical paper frequency
                  </p>
                </Link>
              ))}
            </CardContent>
          </Card>
        )}

        {/* Bottom quick shortcuts */}
        <div className="grid gap-4 sm:grid-cols-3">
          <Card interactive>
            <CardContent className="flex items-center justify-between p-4">
              <div>
                <p className="text-xs text-[#64748B]">My Notes</p>
                <p className="font-display text-lg font-bold text-[#111B35]">
                  {student.notes.length} Revision Notes
                </p>
              </div>
              <Button variant="outline" size="sm" asChild>
                <Link href="/dashboard/notes">Open</Link>
              </Button>
            </CardContent>
          </Card>

          <Card interactive>
            <CardContent className="flex items-center justify-between p-4">
              <div>
                <p className="text-xs text-[#64748B]">Downloaded PDFs</p>
                <p className="font-display text-lg font-bold text-[#111B35]">
                  {student.downloadedAnswers.length} Answers Exported
                </p>
              </div>
              <Button variant="outline" size="sm" asChild>
                <Link href="/dashboard/downloads">View</Link>
              </Button>
            </CardContent>
          </Card>

          <Card interactive>
            <CardContent className="flex items-center justify-between p-4">
              <div className="flex items-center gap-2">
                <Sparkles className="h-4 w-4 text-[#4F46E5]" aria-hidden="true" />
                <div>
                  <p className="text-xs text-[#64748B]">Explore More</p>
                  <p className="font-display text-sm font-bold text-[#111B35]">
                    Full Subject &amp; Q Search
                  </p>
                </div>
              </div>
              <Button variant="primary" size="sm" asChild>
                <Link href="/search">
                  <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
                  Search
                </Link>
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </StudentPortalShell>
  );
}
