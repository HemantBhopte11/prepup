import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowRight,
  BookOpen,
  ChevronRight,
  FileText,
  Flame,
  Layers,
  Sparkles,
} from "lucide-react";
import {
  ChapterFrequencyChart,
  type ChapterChartDatum,
} from "@/components/academic/chapter-frequency-chart";
import { QuestionCard } from "@/components/academic/question-card";
import { SiteShell } from "@/components/layout/site-shell";
import { SubjectVisitTracker } from "@/components/student/activity-tracker";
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
import { Container } from "@/components/ui/container";
import {
  BRANCHES,
  SUBJECTS,
  UNIVERSITIES,
  formatHistoricalFrequency,
  getChaptersBySubject,
  getQuestionsByChapter,
  getQuestionsBySubject,
  getSubjectBySlug,
} from "@/data/catalog";

export function generateStaticParams() {
  return SUBJECTS.map((s) => ({ subjectSlug: s.slug }));
}

export default async function SubjectDashboardPage({
  params,
}: {
  params: Promise<{ subjectSlug: string }>;
}) {
  const { subjectSlug } = await params;
  const subject = getSubjectBySlug(subjectSlug);

  if (!subject) {
    notFound();
  }

  const university = UNIVERSITIES.find((u) => u.id === subject.universityId);
  const branch = BRANCHES.find((b) => b.id === subject.branchId);
  const chapters = getChaptersBySubject(subject.id);
  const questions = getQuestionsBySubject(subject.id);

  const mostRepeated = [...questions]
    .sort((a, b) => b.appearedInPapers - a.appearedInPapers)
    .slice(0, 4);

  const highPriorityTotal = questions.filter((q) => q.priority === "high").length;

  const chartData: ChapterChartDatum[] = chapters.map((ch) => {
    const chQuestions = getQuestionsByChapter(ch.id);
    const avgFreq =
      chQuestions.length > 0
        ? Math.round(
            chQuestions.reduce(
              (acc, q) =>
                acc +
                formatHistoricalFrequency(
                  q.appearedInPapers,
                  q.totalAvailablePapers
                ).pct,
              0
            ) / chQuestions.length
          )
        : 35;

    return {
      chapterId: ch.id,
      chapterSlug: ch.slug,
      chapterNumber: ch.number,
      title: ch.title,
      totalQuestions: chQuestions.length,
      highPriorityCount: ch.highPriorityCount,
      avgPaperFrequencyPct: avgFreq,
    };
  });

  return (
    <SiteShell>
      <SubjectVisitTracker subjectSlug={subject.slug} />
      {/* Subject Header */}
      <section className="border-b border-[#E2E8F0] bg-white py-10 sm:py-14">
        <Container className="space-y-6">
          {/* Breadcrumbs */}
          <nav
            aria-label="Breadcrumb"
            className="flex flex-wrap items-center gap-1.5 text-xs font-medium text-[#64748B]"
          >
            <Link href="/explore" className="hover:text-[#111B35]">
              Academic Explorer
            </Link>
            <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
            {university && (
              <>
                <Link
                  href={`/universities/${university.slug}`}
                  className="hover:text-[#111B35]"
                >
                  {university.shortName}
                </Link>
                <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
              </>
            )}
            <span>{branch?.shortName ?? "Engineering"}</span>
            <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Semester {subject.semester}</span>
            <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
            <span className="font-semibold text-[#111B35]">{subject.code}</span>
          </nav>

          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div className="space-y-3">
              <div className="flex flex-wrap items-center gap-2">
                <Badge variant="navy" className="font-mono text-xs">
                  {subject.code}
                </Badge>
                <Badge variant="indigo">Semester {subject.semester}</Badge>
                <Badge variant="outline">{subject.credits} Credits</Badge>
              </div>
              <h1 className="font-display text-3xl font-extrabold tracking-tight text-[#111B35] sm:text-4xl">
                {subject.name}
              </h1>
              <p className="max-w-3xl text-base leading-relaxed text-[#475569]">
                {subject.overview}
              </p>
            </div>

            <div className="flex flex-wrap gap-2.5">
              <Button variant="outline" asChild>
                <Link href="/papers">
                  <FileText className="h-4 w-4 text-[#4F46E5]" aria-hidden="true" />
                  PYQ Papers
                </Link>
              </Button>
              {chapters[0] && (
                <Button variant="primary" asChild>
                  <Link
                    href={`/subjects/${subject.slug}/chapters/${chapters[0].slug}`}
                  >
                    Start Unit 1
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </Button>
              )}
            </div>
          </div>

          {/* KPI Summary Row */}
          <div className="grid grid-cols-2 gap-4 pt-2 sm:grid-cols-4">
            <Card className="bg-[#F8FAFC] shadow-none">
              <CardContent className="flex items-center gap-3 p-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#EEF2FF] text-[#4F46E5]">
                  <Layers className="h-5 w-5" aria-hidden="true" />
                </div>
                <div>
                  <p className="text-xs text-[#64748B]">Total Chapters</p>
                  <p className="font-display text-2xl font-bold text-[#111B35]">
                    {chapters.length}
                  </p>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-[#F8FAFC] shadow-none">
              <CardContent className="flex items-center gap-3 p-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#EEF2FF] text-[#4F46E5]">
                  <BookOpen className="h-5 w-5" aria-hidden="true" />
                </div>
                <div>
                  <p className="text-xs text-[#64748B]">Total Questions</p>
                  <p className="font-display text-2xl font-bold text-[#111B35]">
                    {questions.length}
                  </p>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-[#F8FAFC] shadow-none">
              <CardContent className="flex items-center gap-3 p-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-rose-50 text-rose-600">
                  <Flame className="h-5 w-5" aria-hidden="true" />
                </div>
                <div>
                  <p className="text-xs text-[#64748B]">High Priority</p>
                  <p className="font-display text-2xl font-bold text-[#111B35]">
                    {highPriorityTotal}
                  </p>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-[#F8FAFC] shadow-none">
              <CardContent className="flex items-center gap-3 p-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-emerald-700">
                  <FileText className="h-5 w-5" aria-hidden="true" />
                </div>
                <div>
                  <p className="text-xs text-[#64748B]">Papers Indexed</p>
                  <p className="font-display text-2xl font-bold text-[#111B35]">
                    {subject.totalPapersIndexed}
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>
        </Container>
      </section>

      {/* Main Subject Dashboard Content */}
      <section className="py-12 sm:py-14">
        <Container className="space-y-12">
          {/* Chart + Important Topics */}
          <div className="grid gap-6 lg:grid-cols-12">
            {chartData.length > 0 && (
              <div className="lg:col-span-7">
                <ChapterFrequencyChart
                  subjectSlug={subject.slug}
                  data={chartData}
                />
              </div>
            )}

            <Card className={chartData.length > 0 ? "lg:col-span-5" : "lg:col-span-12"}>
              <CardHeader className="border-b border-[#F1F5F9]">
                <CardTitle className="flex items-center gap-2 text-base sm:text-lg">
                  <Sparkles className="h-4 w-4 text-[#4F46E5]" aria-hidden="true" />
                  Important Exam Topics
                </CardTitle>
                <CardDescription>
                  Topics with recurring 7-mark appearances across past papers.
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-3 pt-5">
                <ul className="space-y-2.5">
                  {subject.importantTopics.map((topic, idx) => (
                    <li
                      key={topic}
                      className="flex items-center justify-between gap-3 rounded-xl border border-[#F1F5F9] bg-[#F8FAFC] px-3.5 py-2.5 text-sm font-medium text-[#111B35]"
                    >
                      <span>
                        <span className="mr-2 font-mono text-xs font-bold text-[#4F46E5]">
                          0{idx + 1}
                        </span>
                        {topic}
                      </span>
                      <Badge variant="indigo">Focus</Badge>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          </div>

          {/* Chapter List */}
          <div className="space-y-5">
            <h2 className="font-display text-2xl font-bold text-[#111B35]">
              Syllabus Chapters ({chapters.length})
            </h2>
            {chapters.length === 0 ? (
              <Card>
                <CardContent className="flex flex-col items-start justify-between gap-4 p-6 sm:flex-row sm:items-center">
                  <div className="space-y-1">
                    <p className="font-display text-base font-bold text-[#111B35]">
                      Detailed chapter banks for {subject.code} are queued for upload
                    </p>
                    <p className="text-sm text-[#475569]">
                      Inspect our complete 5-unit question bank and diagrams in{" "}
                      <strong>CS-303 Data Structures</strong> while additional
                      branch chapters are indexed.
                    </p>
                  </div>
                  <Button variant="primary" size="sm" asChild className="shrink-0">
                    <Link href="/subjects/cs-303-data-structures">
                      Open CS-303
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </Link>
                  </Button>
                </CardContent>
              </Card>
            ) : (
              <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
              {chapters.map((chapter) => {
                const chQs = getQuestionsByChapter(chapter.id);
                return (
                  <Card
                    key={chapter.id}
                    interactive
                    className="flex flex-col justify-between"
                  >
                    <CardHeader>
                      <div className="flex items-center justify-between gap-2">
                        <Badge variant="navy" className="font-mono">
                          Unit {chapter.number}
                        </Badge>
                        <Badge variant="priority-high">
                          {chapter.highPriorityCount} High Priority
                        </Badge>
                      </div>
                      <CardTitle className="pt-2 text-lg">
                        {chapter.title}
                      </CardTitle>
                      <CardDescription>{chapter.overview}</CardDescription>
                    </CardHeader>

                    <CardContent>
                      <div className="flex flex-wrap gap-1.5">
                        {chapter.topics.map((topic) => (
                          <Badge key={topic} variant="outline" className="text-[11px]">
                            {topic}
                          </Badge>
                        ))}
                      </div>
                    </CardContent>

                    <CardFooter>
                      <span className="font-mono text-xs font-medium text-[#64748B]">
                        {chQs.length} {chQs.length === 1 ? "question" : "questions"}
                      </span>
                      <Button variant="primary" size="sm" asChild>
                        <Link
                          href={`/subjects/${subject.slug}/chapters/${chapter.slug}`}
                        >
                          Open Chapter
                          <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                        </Link>
                      </Button>
                    </CardFooter>
                  </Card>
                );
              })}
              </div>
            )}
          </div>

          {/* Most Repeated Questions */}
          {mostRepeated.length > 0 && (
            <div className="space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <h2 className="font-display text-2xl font-bold text-[#111B35]">
                  Most Repeated Questions
                </h2>
                <span className="text-xs font-medium text-[#64748B]">
                  Ranked by historical appearances in indexed {subject.code} papers
                </span>
              </div>

              <div className="grid gap-5 lg:grid-cols-2">
                {mostRepeated.map((q) => (
                  <QuestionCard
                    key={q.id}
                    question={q}
                    subjectCode={subject.code}
                  />
                ))}
              </div>
            </div>
          )}
        </Container>
      </section>
    </SiteShell>
  );
}
