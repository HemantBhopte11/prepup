"use client";

import Link from "next/link";
import { Download, FileText } from "lucide-react";
import { StudentPortalShell } from "@/components/student/student-portal-shell";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { MASTER_QUESTIONS, SUBJECTS } from "@/data/catalog";
import { useStudentState } from "@/lib/student-store";

export default function DownloadsPage() {
  const student = useStudentState();

  const items = student.downloadedAnswers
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
              Downloaded Answers
            </h1>
            <p className="text-sm text-[#475569]">
              Exam-ready answer PDFs you exported for offline revision.
            </p>
          </div>
          <Badge variant="indigo">
            <Download className="h-3.5 w-3.5" aria-hidden="true" />
            {items.length} Exported
          </Badge>
        </div>

        {items.length === 0 ? (
          <Card>
            <CardContent className="space-y-3 py-12 text-center">
              <p className="font-display text-base font-bold text-[#111B35]">
                No answer PDFs downloaded yet
              </p>
              <p className="text-sm text-[#64748B]">
                Open any question and click &ldquo;Download Answer PDF&rdquo; to
                log and export it here.
              </p>
              <Button variant="primary" size="sm" asChild>
                <Link href="/questions/q-cs303-avl-rotations">
                  Try Sample PDF Export
                </Link>
              </Button>
            </CardContent>
          </Card>
        ) : (
          <div className="space-y-3.5">
            {items.map(({ entry, question, subject }) => (
              <Card key={`${entry.questionId}-${entry.downloadedAt}`} interactive>
                <CardContent className="flex flex-col justify-between gap-4 p-5 sm:flex-row sm:items-center">
                  <div className="min-w-0 space-y-1.5">
                    <div className="flex flex-wrap items-center gap-2">
                      {subject && (
                        <Badge variant="navy" className="font-mono">
                          {subject.code}
                        </Badge>
                      )}
                      <Badge variant="outline">{question.marks} Marks</Badge>
                      <span className="font-mono text-[11px] text-[#64748B]">
                        Exported {entry.downloadedAt.slice(0, 10)}
                      </span>
                    </div>
                    <h2 className="font-display text-base font-bold text-[#111B35]">
                      {question.masterQuestion}
                    </h2>
                  </div>

                  <Button variant="outline" size="sm" asChild className="shrink-0">
                    <Link href={`/questions/${question.id}`}>
                      <FileText className="h-3.5 w-3.5 text-[#4F46E5]" aria-hidden="true" />
                      Open &amp; Re-export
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
