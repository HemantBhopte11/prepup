"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ArrowRight,
  BookOpen,
  Building2,
  Calendar,
  ChevronRight,
  Layers,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
  BRANCHES,
  SUBJECTS,
  UNIVERSITIES,
  getChaptersBySubject,
  getQuestionsBySubject,
} from "@/data/catalog";
import { cn } from "@/lib/utils";

interface AcademicSelectorProps {
  variant?: "compact" | "full";
  initialUniversityId?: string;
  initialBranchId?: string;
  initialSemester?: number;
}

export function AcademicSelector({
  variant = "compact",
  initialUniversityId = "rgpv",
  initialBranchId = "cse",
  initialSemester = 3,
}: AcademicSelectorProps) {
  const router = useRouter();

  const [universityId, setUniversityId] = useState(initialUniversityId);
  const availableBranches = useMemo(
    () => BRANCHES.filter((b) => b.universityId === universityId),
    [universityId]
  );

  const [branchId, setBranchId] = useState(initialBranchId);
  const activeBranch = useMemo(
    () =>
      availableBranches.find((b) => b.id === branchId) ??
      availableBranches[0] ??
      null,
    [availableBranches, branchId]
  );

  const availableSemesters = useMemo(
    () => activeBranch?.semesters ?? [3],
    [activeBranch]
  );

  const [semester, setSemester] = useState(initialSemester);
  const activeSemester = availableSemesters.includes(semester)
    ? semester
    : availableSemesters[0];

  const matchingSubjects = useMemo(() => {
    if (!activeBranch) return [];
    return SUBJECTS.filter(
      (s) =>
        s.universityId === universityId &&
        s.branchId === activeBranch.id &&
        s.semester === activeSemester
    );
  }, [universityId, activeBranch, activeSemester]);

  const [subjectSlug, setSubjectSlug] = useState("cs-303-data-structures");
  const activeSubject =
    matchingSubjects.find((s) => s.slug === subjectSlug) ??
    matchingSubjects[0] ??
    null;

  function handleUniversityChange(nextUnivId: string) {
    setUniversityId(nextUnivId);
    const nextBranches = BRANCHES.filter((b) => b.universityId === nextUnivId);
    const nextBranch = nextBranches[0];
    if (nextBranch) {
      setBranchId(nextBranch.id);
      setSemester(nextBranch.semesters[0]);
      const nextSub = SUBJECTS.find(
        (s) =>
          s.universityId === nextUnivId &&
          s.branchId === nextBranch.id &&
          s.semester === nextBranch.semesters[0]
      );
      if (nextSub) setSubjectSlug(nextSub.slug);
    }
  }

  function handleBranchChange(nextBranchId: string) {
    setBranchId(nextBranchId);
    const nextBranch = availableBranches.find((b) => b.id === nextBranchId);
    if (nextBranch) {
      const nextSem = nextBranch.semesters.includes(activeSemester)
        ? activeSemester
        : nextBranch.semesters[0];
      setSemester(nextSem);
      const nextSub = SUBJECTS.find(
        (s) =>
          s.universityId === universityId &&
          s.branchId === nextBranch.id &&
          s.semester === nextSem
      );
      if (nextSub) setSubjectSlug(nextSub.slug);
    }
  }

  function handleSemesterChange(nextSem: number) {
    setSemester(nextSem);
    if (!activeBranch) return;
    const nextSub = SUBJECTS.find(
      (s) =>
        s.universityId === universityId &&
        s.branchId === activeBranch.id &&
        s.semester === nextSem
    );
    if (nextSub) setSubjectSlug(nextSub.slug);
  }

  if (variant === "compact") {
    return (
      <Card className="border-[#E2E8F0] bg-white shadow-card">
        <CardContent className="p-5 sm:p-6">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <Badge variant="indigo">Quick Academic Selector</Badge>
              <span className="text-xs font-medium text-[#64748B]">
                University → Branch → Semester → Subject
              </span>
            </div>
            <Link
              href="/explore"
              className="inline-flex items-center gap-1 text-xs font-semibold text-[#4F46E5] hover:underline"
            >
              Open Full Explorer
              <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
            {/* University */}
            <label className="space-y-1.5">
              <span className="flex items-center gap-1.5 text-xs font-semibold text-[#475569]">
                <Building2 className="h-3.5 w-3.5 text-[#4F46E5]" aria-hidden="true" />
                University
              </span>
              <select
                value={universityId}
                onChange={(e) => handleUniversityChange(e.target.value)}
                className="h-11 w-full rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] px-3 text-sm font-medium text-[#111B35] focus:border-[#4F46E5] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#4F46E5]/15"
              >
                {UNIVERSITIES.filter((u) =>
                  BRANCHES.some((b) => b.universityId === u.id)
                ).map((u) => (
                  <option key={u.id} value={u.id}>
                    {u.shortName}
                  </option>
                ))}
              </select>
            </label>

            {/* Branch */}
            <label className="space-y-1.5">
              <span className="flex items-center gap-1.5 text-xs font-semibold text-[#475569]">
                <Layers className="h-3.5 w-3.5 text-[#4F46E5]" aria-hidden="true" />
                Branch
              </span>
              <select
                value={activeBranch?.id ?? ""}
                onChange={(e) => handleBranchChange(e.target.value)}
                className="h-11 w-full rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] px-3 text-sm font-medium text-[#111B35] focus:border-[#4F46E5] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#4F46E5]/15"
              >
                {availableBranches.map((b) => (
                  <option key={b.id} value={b.id}>
                    {b.name} ({b.shortName})
                  </option>
                ))}
              </select>
            </label>

            {/* Semester */}
            <label className="space-y-1.5">
              <span className="flex items-center gap-1.5 text-xs font-semibold text-[#475569]">
                <Calendar className="h-3.5 w-3.5 text-[#4F46E5]" aria-hidden="true" />
                Semester
              </span>
              <select
                value={activeSemester}
                onChange={(e) => handleSemesterChange(Number(e.target.value))}
                className="h-11 w-full rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] px-3 text-sm font-medium text-[#111B35] focus:border-[#4F46E5] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#4F46E5]/15"
              >
                {availableSemesters.map((sem) => (
                  <option key={sem} value={sem}>
                    Semester {sem}
                  </option>
                ))}
              </select>
            </label>

            {/* Subject */}
            <label className="space-y-1.5">
              <span className="flex items-center gap-1.5 text-xs font-semibold text-[#475569]">
                <BookOpen className="h-3.5 w-3.5 text-[#4F46E5]" aria-hidden="true" />
                Subject
              </span>
              <select
                value={activeSubject?.slug ?? ""}
                onChange={(e) => setSubjectSlug(e.target.value)}
                className="h-11 w-full rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] px-3 text-sm font-medium text-[#111B35] focus:border-[#4F46E5] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#4F46E5]/15"
              >
                {matchingSubjects.map((s) => (
                  <option key={s.id} value={s.slug}>
                    {s.code} · {s.name}
                  </option>
                ))}
              </select>
            </label>

            {/* Launch Button */}
            <div className="flex items-end sm:col-span-2 lg:col-span-1">
              <Button
                type="button"
                variant="primary"
                size="lg"
                className="h-11 w-full text-sm"
                disabled={!activeSubject}
                onClick={() => {
                  if (activeSubject) {
                    router.push(`/subjects/${activeSubject.slug}`);
                  }
                }}
              >
                Open Subject
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>
    );
  }

  // Full 4-Step Academic Selection Flow
  const activeUni = UNIVERSITIES.find((u) => u.id === universityId);

  return (
    <div className="space-y-8">
      {/* Live Breadcrumb Flow Bar */}
      <div className="flex flex-wrap items-center gap-2 rounded-2xl border border-[#E2E8F0] bg-white px-5 py-3.5 shadow-2xs">
        <span className="text-xs font-semibold uppercase tracking-wider text-[#64748B]">
          Selected Path:
        </span>
        <Badge variant="navy">{activeUni?.shortName ?? "Select University"}</Badge>
        <ChevronRight className="h-4 w-4 text-[#94A3B8]" aria-hidden="true" />
        <Badge variant="outline">{activeBranch?.name ?? "Select Branch"}</Badge>
        <ChevronRight className="h-4 w-4 text-[#94A3B8]" aria-hidden="true" />
        <Badge variant="outline">Semester {activeSemester}</Badge>
        <ChevronRight className="h-4 w-4 text-[#94A3B8]" aria-hidden="true" />
        <Badge variant="indigo">
          {activeSubject ? `${activeSubject.code} · ${activeSubject.name}` : "Choose Subject"}
        </Badge>
      </div>

      <div className="grid gap-6 lg:grid-cols-12">
        {/* Step 1: University */}
        <Card className="lg:col-span-4">
          <CardContent className="space-y-3 p-5">
            <div className="flex items-center justify-between">
              <span className="font-mono text-xs font-semibold text-[#4F46E5]">
                STEP 1 · UNIVERSITY
              </span>
              <Building2 className="h-4 w-4 text-[#64748B]" aria-hidden="true" />
            </div>
            <div className="space-y-2">
              {UNIVERSITIES.map((u) => {
                const hasBranches = BRANCHES.some((b) => b.universityId === u.id);
                const selected = u.id === universityId;
                return (
                  <button
                    key={u.id}
                    type="button"
                    disabled={!hasBranches}
                    onClick={() => handleUniversityChange(u.id)}
                    className={cn(
                      "flex w-full items-center justify-between rounded-xl border p-3.5 text-left transition-all",
                      selected
                        ? "border-[#4F46E5] bg-[#EEF2FF]/70 ring-1 ring-[#4F46E5]"
                        : "border-[#E2E8F0] bg-white hover:border-[#CBD5E1] hover:bg-[#F8FAFC]",
                      !hasBranches && "cursor-not-allowed opacity-55"
                    )}
                  >
                    <div className="min-w-0 pr-2">
                      <p className="font-display text-sm font-bold text-[#111B35]">
                        {u.shortName}
                      </p>
                      <p className="truncate text-xs text-[#64748B]">
                        {u.location}
                      </p>
                    </div>
                    <Badge variant={u.status === "Active" ? "success" : "default"}>
                      {u.status}
                    </Badge>
                  </button>
                );
              })}
            </div>
          </CardContent>
        </Card>

        {/* Step 2 & 3: Branch + Semester */}
        <Card className="lg:col-span-4">
          <CardContent className="space-y-6 p-5">
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs font-semibold text-[#4F46E5]">
                  STEP 2 · BRANCH
                </span>
                <Layers className="h-4 w-4 text-[#64748B]" aria-hidden="true" />
              </div>
              <div className="space-y-2">
                {availableBranches.map((b) => {
                  const selected = b.id === activeBranch?.id;
                  return (
                    <button
                      key={b.id}
                      type="button"
                      onClick={() => handleBranchChange(b.id)}
                      className={cn(
                        "flex w-full items-center justify-between rounded-xl border p-3 text-left transition-all",
                        selected
                          ? "border-[#4F46E5] bg-[#EEF2FF]/70 ring-1 ring-[#4F46E5]"
                          : "border-[#E2E8F0] bg-white hover:border-[#CBD5E1] hover:bg-[#F8FAFC]"
                      )}
                    >
                      <div>
                        <p className="font-display text-sm font-bold text-[#111B35]">
                          {b.name}
                        </p>
                        <p className="font-mono text-xs text-[#64748B]">
                          Branch Code: {b.code}
                        </p>
                      </div>
                      <Badge variant={selected ? "indigo" : "outline"}>
                        {b.shortName}
                      </Badge>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="space-y-3 border-t border-[#F1F5F9] pt-5">
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs font-semibold text-[#4F46E5]">
                  STEP 3 · SEMESTER
                </span>
                <Calendar className="h-4 w-4 text-[#64748B]" aria-hidden="true" />
              </div>
              <div className="flex flex-wrap gap-2">
                {availableSemesters.map((sem) => {
                  const selected = sem === activeSemester;
                  return (
                    <button
                      key={sem}
                      type="button"
                      onClick={() => handleSemesterChange(sem)}
                      className={cn(
                        "rounded-xl border px-4 py-2.5 text-sm font-semibold transition-all",
                        selected
                          ? "border-[#4F46E5] bg-[#4F46E5] text-white shadow-xs"
                          : "border-[#E2E8F0] bg-white text-[#111B35] hover:bg-[#F8FAFC]"
                      )}
                    >
                      Semester {sem}
                    </button>
                  );
                })}
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Step 4: Subjects */}
        <Card className="lg:col-span-4">
          <CardContent className="space-y-3 p-5">
            <div className="flex items-center justify-between">
              <span className="font-mono text-xs font-semibold text-[#4F46E5]">
                STEP 4 · SUBJECT
              </span>
              <BookOpen className="h-4 w-4 text-[#64748B]" aria-hidden="true" />
            </div>

            <div className="space-y-3">
              {matchingSubjects.map((sub) => {
                const chapterCount = getChaptersBySubject(sub.id).length;
                const questionCount = getQuestionsBySubject(sub.id).length;
                return (
                  <div
                    key={sub.id}
                    className="rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-4 transition-all hover:border-[#C7D2FE] hover:bg-white"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <Badge variant="navy" className="font-mono">
                          {sub.code}
                        </Badge>
                        <h3 className="mt-2 font-display text-base font-bold text-[#111B35]">
                          {sub.name}
                        </h3>
                      </div>
                      <span className="font-mono text-xs text-[#64748B]">
                        {sub.credits} Credits
                      </span>
                    </div>

                    <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-[#475569]">
                      {sub.overview}
                    </p>

                    <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-[#E2E8F0] pt-3">
                      <span className="font-mono text-[11px] font-medium text-[#64748B]">
                        {chapterCount} units · {questionCount} master Qs
                      </span>
                      <Button variant="primary" size="sm" asChild>
                        <Link href={`/subjects/${sub.slug}`}>
                          Open Dashboard
                          <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                        </Link>
                      </Button>
                    </div>
                  </div>
                );
              })}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
