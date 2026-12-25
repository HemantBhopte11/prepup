"use client";

import Link from "next/link";
import { ArrowRight, Clock } from "lucide-react";
import { FrequencyPill } from "@/components/academic/frequency-pill";
import { PriorityBadge } from "@/components/academic/priority-badge";
import { StudentPortalShell } from "@/components/student/student-portal-shell";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { MASTER_QUESTIONS, SUBJECTS } from "@/data/catalog";
import { useStudentState } from "@/lib/student-store";

export default function HistoryPage() {
  const student = useStudentState();

  const items = student.recentQuestions
    .map((entry) => {
      const q = MASTER_QUESTIONS.find((m) => m.id === entry.questionId);
      if (!q) return null;
      const sub = SUBJECTS.find((s) => s.id === q.subjectId);
      return { entry, question: q, subject: sub };
    })
    .filter((x): x is NonNullable<typeof x> => Boolean(x));

  return (
    <StudentPortalShell>
      <div className="space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h1 className="font-display text-2xl font-extrabold text-[#111B35]">
              Recently Viewed Questions
            </h1>
            <p className="text-sm text-[#475569]">
              Automatically tracked as you open master questions and exam
              answers.
            </p>
          </div>
          <Badge variant="indigo">
            <Clock className="h-3.5 w-3.5" aria-hidden="true" />
            {items.length} Viewed
          </Badge>
        </div>

        {items.length === 0 ? (
          <Card>
            <CardContent className="space-y-3 py-12 text-center">
              <p className="font-display text-base font-bold text-[#111B35]">
                No question views logged yet
              </p>
              <Button variant="primary" size="sm" asChild>
                <Link href="/subjects/cs-303-data-structures">
                  Start Browsing Questions
                </Link>
              </Button>
            </CardContent>
          </Card>
        ) : (
          <div className="space-y-3.5">
            {items.map(({ entry, question, subject }) => (
              <Card key={`${entry.questionId}-${entry.viewedAt}`} interactive>
                <CardContent className="flex flex-col justify-between gap-4 p-5 sm:flex-row sm:items-center">
                  <div className="min-w-0 space-y-2">
                    <div className="flex flex-wrap items-center gap-2">
                      {subject && (
                        <Badge variant="navy" className="font-mono">
                          {subject.code}
                        </Badge>
                      )}
                      <PriorityBadge priority={question.priority} />
                      <span className="font-mono text-[11px] text-[#64748B]">
                        Viewed {entry.viewedAt.slice(0, 10)}
                      </span>
                    </div>
                    <h2 className="font-display text-base font-bold text-[#111B35]">
                      {question.masterQuestion}
                    </h2>
                    <FrequencyPill
                      compact
                      appearedInPapers={question.appearedInPapers}
                      totalAvailablePapers={question.totalAvailablePapers}
                    />
                  </div>

                  <Button variant="primary" size="sm" asChild className="shrink-0">
                    <Link href={`/questions/${question.id}`}>
                      Revisit Answer
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </Link>
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </div>
    </StudentPortalShell>
  );
}
