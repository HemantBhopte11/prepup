import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, BookOpen, ChevronRight } from "lucide-react";
import { ChapterQuestionExplorer } from "@/components/academic/chapter-question-explorer";
import { SiteShell } from "@/components/layout/site-shell";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import {
  CHAPTERS,
  SUBJECTS,
  getChapterBySlug,
  getQuestionsByChapter,
  getSubjectBySlug,
} from "@/data/catalog";

export function generateStaticParams() {
  const paths: { subjectSlug: string; chapterSlug: string }[] = [];
  for (const subject of SUBJECTS) {
    const chs = CHAPTERS.filter((c) => c.subjectId === subject.id);
    for (const ch of chs) {
      paths.push({ subjectSlug: subject.slug, chapterSlug: ch.slug });
    }
  }
  return paths;
}

export default async function ChapterPage({
  params,
}: {
  params: Promise<{ subjectSlug: string; chapterSlug: string }>;
}) {
  const { subjectSlug, chapterSlug } = await params;
  const subject = getSubjectBySlug(subjectSlug);
  if (!subject) notFound();

  const chapter = getChapterBySlug(subject.id, chapterSlug);
  if (!chapter) notFound();

  const questions = getQuestionsByChapter(chapter.id);

  return (
    <SiteShell>
      {/* Chapter Header */}
      <section className="border-b border-[#E2E8F0] bg-white py-10 sm:py-14">
        <Container className="space-y-5">
          <nav
            aria-label="Breadcrumb"
            className="flex flex-wrap items-center gap-1.5 text-xs font-medium text-[#64748B]"
          >
            <Link href="/explore" className="hover:text-[#111B35]">
              Explorer
            </Link>
            <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
            <Link
              href={`/subjects/${subject.slug}`}
              className="hover:text-[#111B35]"
            >
              {subject.code} · {subject.name}
            </Link>
            <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
            <span className="font-semibold text-[#111B35]">
              Unit {chapter.number}
            </span>
          </nav>

          <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
            <div className="space-y-3">
              <div className="flex flex-wrap items-center gap-2">
                <Badge variant="navy" className="font-mono">
                  {subject.code} · Unit {chapter.number}
                </Badge>
                <Badge variant="indigo">
                  {questions.length} Indexed{" "}
                  {questions.length === 1 ? "Question" : "Questions"}
                </Badge>
                <Badge variant="priority-high">
                  {chapter.highPriorityCount} High Priority
                </Badge>
              </div>
              <h1 className="font-display text-3xl font-extrabold tracking-tight text-[#111B35] sm:text-4xl">
                {chapter.title}
              </h1>
              <p className="max-w-3xl text-base leading-relaxed text-[#475569]">
                {chapter.overview}
              </p>
            </div>

            <Button variant="outline" size="sm" asChild className="self-start">
              <Link href={`/subjects/${subject.slug}`}>
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                Back to {subject.code} Dashboard
              </Link>
            </Button>
          </div>

          <div className="flex flex-wrap items-center gap-2 pt-1">
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#64748B]">
              <BookOpen className="h-3.5 w-3.5 text-[#4F46E5]" aria-hidden="true" />
              Topics Covered:
            </span>
            {chapter.topics.map((t) => (
              <Badge key={t} variant="outline">
                {t}
              </Badge>
            ))}
          </div>
        </Container>
      </section>

      {/* Topic-wise Questions */}
      <section className="py-12 sm:py-14">
        <Container>
          <ChapterQuestionExplorer
            subjectCode={subject.code}
            chapterTitle={`Unit ${chapter.number}: ${chapter.title}`}
            topics={chapter.topics}
            questions={questions}
          />
        </Container>
      </section>
    </SiteShell>
  );
}
