"use client";

import { Suspense, useMemo, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { ArrowRight, BookOpen, Search } from "lucide-react";
import { QuestionCard } from "@/components/academic/question-card";
import { SiteShell } from "@/components/layout/site-shell";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Container } from "@/components/ui/container";
import { Input } from "@/components/ui/input";
import { SectionHeader } from "@/components/ui/section-header";
import { MASTER_QUESTIONS, SUBJECTS } from "@/data/catalog";
import { cn } from "@/lib/utils";
import type { PriorityLevel } from "@/types/academic";

type ScopeTab = "all" | "subjects" | "questions";

function GlobalSearchInner() {
  const searchParams = useSearchParams();
  const initialQuery = searchParams.get("q") ?? "";

  const [query, setQuery] = useState(initialQuery);
  const [scope, setScope] = useState<ScopeTab>("all");
  const [priorityFilter, setPriorityFilter] = useState<"all" | PriorityLevel>("all");

  const normalized = query.trim().toLowerCase();

  const matchingSubjects = useMemo(() => {
    if (scope === "questions") return [];
    return SUBJECTS.filter((s) => {
      if (!normalized) return true;
      return (
        s.code.toLowerCase().includes(normalized) ||
        s.name.toLowerCase().includes(normalized) ||
        s.overview.toLowerCase().includes(normalized) ||
        s.importantTopics.some((t) => t.toLowerCase().includes(normalized))
      );
    });
  }, [normalized, scope]);

  const matchingQuestions = useMemo(() => {
    if (scope === "subjects") return [];
    return MASTER_QUESTIONS.filter((q) => {
      if (priorityFilter !== "all" && q.priority !== priorityFilter) return false;
      if (!normalized) return true;
      const sub = SUBJECTS.find((s) => s.id === q.subjectId);
      return (
        q.masterQuestion.toLowerCase().includes(normalized) ||
        q.topic.toLowerCase().includes(normalized) ||
        q.answerSummary.toLowerCase().includes(normalized) ||
        Boolean(sub && sub.code.toLowerCase().includes(normalized)) ||
        Boolean(sub && sub.name.toLowerCase().includes(normalized))
      );
    });
  }, [normalized, scope, priorityFilter]);

  return (
    <div className="space-y-8">
      {/* Search Bar & Filters */}
      <Card>
        <CardContent className="space-y-4 p-5">
          <Input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            aria-label="Search across subjects and questions"
            placeholder="Search by subject code (CS-303), topic (AVL, Dijkstra, BCNF), or question keyword..."
            leadingIcon={<Search className="h-4 w-4" />}
          />

          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap gap-2">
              {(
                [
                  { id: "all", label: "All Results" },
                  { id: "subjects", label: "Subjects" },
                  { id: "questions", label: "Questions" },
                ] as const
              ).map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setScope(tab.id)}
                  className={cn(
                    "rounded-xl border px-3.5 py-1.5 text-xs font-semibold transition-colors",
                    scope === tab.id
                      ? "border-[#4F46E5] bg-[#4F46E5] text-white"
                      : "border-[#E2E8F0] bg-[#F8FAFC] text-[#475569] hover:text-[#111B35]"
                  )}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <span className="text-xs font-medium text-[#64748B]">Priority:</span>
              {(["all", "high", "medium", "standard"] as const).map((p) => (
                <button
                  key={p}
                  type="button"
                  onClick={() => setPriorityFilter(p)}
                  className={cn(
                    "rounded-lg border px-2.5 py-1 text-xs font-medium capitalize transition-colors",
                    priorityFilter === p
                      ? "border-[#111B35] bg-[#111B35] text-white"
                      : "border-[#E2E8F0] bg-white text-[#475569]"
                  )}
                >
                  {p}
                </button>
              ))}
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Subject Matches */}
      {matchingSubjects.length > 0 && (
        <div className="space-y-4">
          <h2 className="font-display text-xl font-bold text-[#111B35]">
            Subjects ({matchingSubjects.length})
          </h2>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {matchingSubjects.map((sub) => (
              <Card key={sub.id} interactive className="flex flex-col justify-between">
                <CardHeader className="pb-3">
                  <div className="flex items-center justify-between">
                    <Badge variant="navy" className="font-mono">
                      {sub.code}
                    </Badge>
                    <Badge variant="outline">Sem {sub.semester}</Badge>
                  </div>
                  <CardTitle className="pt-2 text-base">{sub.name}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="line-clamp-2 text-xs leading-relaxed text-[#475569]">
                    {sub.overview}
                  </p>
                </CardContent>
                <CardFooter>
                  <span className="inline-flex items-center gap-1 text-xs text-[#64748B]">
                    <BookOpen className="h-3.5 w-3.5 text-[#4F46E5]" aria-hidden="true" />
                    {sub.totalPapersIndexed} papers
                  </span>
                  <Button variant="primary" size="sm" asChild>
                    <Link href={`/subjects/${sub.slug}`}>
                      Open
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </Link>
                  </Button>
                </CardFooter>
              </Card>
            ))}
          </div>
        </div>
      )}

      {/* Question Matches */}
      {matchingQuestions.length > 0 && (
        <div className="space-y-4">
          <h2 className="font-display text-xl font-bold text-[#111B35]">
            Master Questions ({matchingQuestions.length})
          </h2>
          <div className="grid gap-5 lg:grid-cols-2">
            {matchingQuestions.map((q) => {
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
        </div>
      )}

      {matchingSubjects.length === 0 && matchingQuestions.length === 0 && (
        <Card>
          <CardContent className="py-12 text-center">
            <p className="font-display text-base font-bold text-[#111B35]">
              No matching subjects or questions found
            </p>
            <p className="mt-1 text-sm text-[#64748B]">
              Try keywords like AVL, Dijkstra, Quick Sort, BCNF, or CS-303.
            </p>
          </CardContent>
        </Card>
      )}
    </div>
  );
}

export default function SearchPage() {
  return (
    <SiteShell>
      <section className="border-b border-[#E2E8F0] bg-white py-12 sm:py-16">
        <Container>
          <SectionHeader
            eyebrow="Step 10 · Global Search"
            title="Search Across Subjects & Master Questions"
            description="Find university subjects, important topics, repeated questions, and exam-ready answers instantly."
          />
        </Container>
      </section>

      <section className="py-12 sm:py-14">
        <Container>
          <Suspense
            fallback={
              <div className="rounded-2xl border border-[#E2E8F0] bg-white p-8 text-sm text-[#64748B]">
                Loading search index...
              </div>
            }
          >
            <GlobalSearchInner />
          </Suspense>
        </Container>
      </section>
    </SiteShell>
  );
}
