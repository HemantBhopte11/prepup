"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { Bookmark, Search } from "lucide-react";
import { QuestionCard } from "@/components/academic/question-card";
import { StudentPortalShell } from "@/components/student/student-portal-shell";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { MASTER_QUESTIONS, SUBJECTS } from "@/data/catalog";
import { useStudentState } from "@/lib/student-store";

export default function BookmarksPage() {
  const student = useStudentState();
  const [query, setQuery] = useState("");
  const [subjectFilter, setSubjectFilter] = useState("ALL");

  const bookmarkedItems = useMemo(() => {
    const q = query.trim().toLowerCase();
    return MASTER_QUESTIONS.filter((item) => {
      if (!student.bookmarkedQuestionIds.includes(item.id)) return false;
      if (subjectFilter !== "ALL" && item.subjectId !== subjectFilter)
        return false;
      if (!q) return true;
      return (
        item.masterQuestion.toLowerCase().includes(q) ||
        item.topic.toLowerCase().includes(q)
      );
    });
  }, [student.bookmarkedQuestionIds, query, subjectFilter]);

  return (
    <StudentPortalShell>
      <div className="space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h1 className="font-display text-2xl font-extrabold text-[#111B35]">
              My Bookmarks
            </h1>
            <p className="text-sm text-[#475569]">
              Questions saved for targeted exam revision across your subjects.
            </p>
          </div>
          <Badge variant="indigo">
            <Bookmark className="h-3.5 w-3.5" aria-hidden="true" />
            {student.bookmarkedQuestionIds.length} Saved
          </Badge>
        </div>

        <Card>
          <CardContent className="flex flex-col gap-3 p-4 sm:flex-row">
            <div className="flex-1">
              <Input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                aria-label="Filter bookmarks"
                placeholder="Filter bookmarked questions..."
                leadingIcon={<Search className="h-4 w-4" />}
              />
            </div>
            <select
              aria-label="Filter bookmarks by subject"
              value={subjectFilter}
              onChange={(e) => setSubjectFilter(e.target.value)}
              className="h-11 rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] px-3 text-sm font-medium text-[#111B35]"
            >
              <option value="ALL">All Subjects</option>
              {SUBJECTS.map((s) => (
                <option key={s.id} value={s.id}>
                  {s.code} · {s.name}
                </option>
              ))}
            </select>
          </CardContent>
        </Card>

        {bookmarkedItems.length === 0 ? (
          <Card>
            <CardContent className="space-y-3 py-12 text-center">
              <p className="font-display text-base font-bold text-[#111B35]">
                {student.bookmarkedQuestionIds.length === 0
                  ? "You haven't bookmarked any questions yet"
                  : "No bookmarks match your search filter"}
              </p>
              <p className="text-sm text-[#64748B]">
                Click Bookmark on any question card or answer page to save it
                here.
              </p>
              <Button variant="primary" size="sm" asChild>
                <Link href="/subjects/cs-303-data-structures">
                  Explore CS-303 Questions
                </Link>
              </Button>
            </CardContent>
          </Card>
        ) : (
          <div className="grid gap-5 lg:grid-cols-2">
            {bookmarkedItems.map((q) => {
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
    </StudentPortalShell>
  );
}
