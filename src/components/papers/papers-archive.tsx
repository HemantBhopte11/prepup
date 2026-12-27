"use client";

import { useMemo, useState } from "react";
import { Calendar, Eye, FileText, RotateCcw, Search } from "lucide-react";
import { PaperPreviewModal } from "@/components/papers/paper-preview-modal";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { BRANCHES, PYQ_PAPERS, SUBJECTS } from "@/data/catalog";
import type { PyqPaperItem } from "@/types/academic";

export function PapersArchive() {
  const [query, setQuery] = useState("");
  const [yearFilter, setYearFilter] = useState<string>("ALL");
  const [semesterFilter, setSemesterFilter] = useState<string>("ALL");
  const [branchFilter, setBranchFilter] = useState<string>("ALL");
  const [subjectFilter, setSubjectFilter] = useState<string>("ALL");
  const [sortBy, setSortBy] = useState<"newest" | "oldest" | "code">("newest");
  const [previewPaper, setPreviewPaper] = useState<PyqPaperItem | null>(null);

  const years = useMemo(
    () => Array.from(new Set(PYQ_PAPERS.map((p) => p.year))).sort((a, b) => b - a),
    []
  );
  const semesters = useMemo(
    () => Array.from(new Set(PYQ_PAPERS.map((p) => p.semester))).sort((a, b) => a - b),
    []
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = PYQ_PAPERS.filter((paper) => {
      if (yearFilter !== "ALL" && String(paper.year) !== yearFilter) return false;
      if (semesterFilter !== "ALL" && String(paper.semester) !== semesterFilter)
        return false;
      if (branchFilter !== "ALL" && paper.branchId !== branchFilter) return false;
      if (subjectFilter !== "ALL" && paper.subjectId !== subjectFilter) return false;
      if (!q) return true;
      return (
        paper.subjectCode.toLowerCase().includes(q) ||
        paper.subjectName.toLowerCase().includes(q) ||
        paper.examDateLabel.toLowerCase().includes(q)
      );
    });

    return list.slice().sort((a, b) => {
      if (sortBy === "oldest") return a.year - b.year;
      if (sortBy === "code") return a.subjectCode.localeCompare(b.subjectCode);
      return b.year - a.year;
    });
  }, [query, yearFilter, semesterFilter, branchFilter, subjectFilter, sortBy]);

  function resetFilters() {
    setQuery("");
    setYearFilter("ALL");
    setSemesterFilter("ALL");
    setBranchFilter("ALL");
    setSubjectFilter("ALL");
    setSortBy("newest");
  }

  return (
    <>
      <div className="space-y-8">
        {/* Multi-Filter Toolbar */}
        <Card>
          <CardContent className="space-y-4 p-5">
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
              <div className="sm:col-span-2 lg:col-span-1">
                <Input
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  aria-label="Search papers"
                  placeholder="Search CS-303, DBMS..."
                  leadingIcon={<Search className="h-4 w-4" />}
                />
              </div>

              <select
                aria-label="Filter by year"
                value={yearFilter}
                onChange={(e) => setYearFilter(e.target.value)}
                className="h-11 rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] px-3 text-sm font-medium text-[#111B35] focus:border-[#4F46E5] focus:bg-white focus:outline-none"
              >
                <option value="ALL">All Years</option>
                {years.map((y) => (
                  <option key={y} value={String(y)}>
                    {y}
                  </option>
                ))}
              </select>

              <select
                aria-label="Filter by semester"
                value={semesterFilter}
                onChange={(e) => setSemesterFilter(e.target.value)}
                className="h-11 rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] px-3 text-sm font-medium text-[#111B35] focus:border-[#4F46E5] focus:bg-white focus:outline-none"
              >
                <option value="ALL">All Semesters</option>
                {semesters.map((s) => (
                  <option key={s} value={String(s)}>
                    Semester {s}
                  </option>
                ))}
              </select>

              <select
                aria-label="Filter by branch"
                value={branchFilter}
                onChange={(e) => setBranchFilter(e.target.value)}
                className="h-11 rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] px-3 text-sm font-medium text-[#111B35] focus:border-[#4F46E5] focus:bg-white focus:outline-none"
              >
                <option value="ALL">All Branches</option>
                {BRANCHES.filter((b) => b.universityId === "rgpv").map((b) => (
                  <option key={b.id} value={b.id}>
                    {b.name}
                  </option>
                ))}
              </select>

              <select
                aria-label="Filter by subject"
                value={subjectFilter}
                onChange={(e) => setSubjectFilter(e.target.value)}
                className="h-11 rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] px-3 text-sm font-medium text-[#111B35] focus:border-[#4F46E5] focus:bg-white focus:outline-none"
              >
                <option value="ALL">All Subjects</option>
                {SUBJECTS.filter((s) => s.universityId === "rgpv").map((s) => (
                  <option key={s.id} value={s.id}>
                    {s.code} · {s.name}
                  </option>
                ))}
              </select>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 text-xs text-[#64748B]">
              <span>
                Showing <strong className="text-[#111B35]">{filtered.length}</strong>{" "}
                of {PYQ_PAPERS.length} indexed papers
              </span>
              <div className="flex flex-wrap items-center gap-3">
                <select
                  aria-label="Sort papers"
                  value={sortBy}
                  onChange={(e) =>
                    setSortBy(e.target.value as "newest" | "oldest" | "code")
                  }
                  className="h-8 rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] px-2.5 text-xs font-medium text-[#111B35]"
                >
                  <option value="newest">Sort: Newest Year</option>
                  <option value="oldest">Sort: Oldest Year</option>
                  <option value="code">Sort: Subject Code (A–Z)</option>
                </select>
                <button
                  type="button"
                  onClick={resetFilters}
                  className="inline-flex items-center gap-1 font-semibold text-[#4F46E5] hover:underline"
                >
                  <RotateCcw className="h-3 w-3" aria-hidden="true" />
                  Reset Filters
                </button>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Papers Grid */}
        {filtered.length === 0 ? (
          <Card>
            <CardContent className="py-12 text-center">
              <p className="font-display text-base font-bold text-[#111B35]">
                No papers match your active filters
              </p>
              <Button variant="outline" size="sm" className="mt-3" onClick={resetFilters}>
                Clear Filters
              </Button>
            </CardContent>
          </Card>
        ) : (
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((paper) => (
              <Card key={paper.id} interactive className="flex flex-col justify-between">
                <CardHeader className="space-y-2.5">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <Badge variant="navy" className="font-mono">
                      {paper.subjectCode}
                    </Badge>
                    <div className="flex items-center gap-1.5">
                      <Badge variant="indigo">{paper.year}</Badge>
                      <Badge variant="outline">Sem {paper.semester}</Badge>
                    </div>
                  </div>
                  <CardTitle className="text-lg">{paper.subjectName}</CardTitle>
                </CardHeader>

                <CardContent className="space-y-2 text-xs text-[#475569]">
                  <p className="flex items-center gap-1.5 font-medium text-[#111B35]">
                    <Calendar className="h-3.5 w-3.5 text-[#4F46E5]" aria-hidden="true" />
                    {paper.examDateLabel} · {paper.session}
                  </p>
                  <p className="flex items-center gap-1.5">
                    <FileText className="h-3.5 w-3.5 text-[#64748B]" aria-hidden="true" />
                    {paper.scheme} · {paper.maxMarks} Marks · {paper.duration}
                  </p>
                </CardContent>

                <CardFooter>
                  <span className="font-mono text-xs text-[#64748B]">
                    {paper.questionCount} questions
                  </span>
                  <Button
                    type="button"
                    variant="primary"
                    size="sm"
                    onClick={() => setPreviewPaper(paper)}
                  >
                    <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                    Preview &amp; PDF
                  </Button>
                </CardFooter>
              </Card>
            ))}
          </div>
        )}
      </div>

      <PaperPreviewModal
        paper={previewPaper}
        onClose={() => setPreviewPaper(null)}
      />
    </>
  );
}
