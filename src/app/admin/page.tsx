"use client";

import Link from "next/link";
import {
  Activity,
  AlertTriangle,
  ArrowRight,
  BookOpen,
  Building2,
  CheckCircle2,
  FileCheck2,
  FileText,
  FileUp,
  FolderKanban,
  GitMerge,
  Layers,
} from "lucide-react";
import { AdminShell } from "@/components/admin/admin-shell";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ANSWER_WORKFLOW_STEPS } from "@/config/brand";
import { useAdminState } from "@/lib/admin-store";

export default function AdminDashboardPage() {
  const admin = useAdminState();

  const awaitingVerificationCount =
    admin.extractedQuestions.filter((q) => q.status !== "Grouped").length +
    admin.questionGroups.filter((g) => g.flaggedForReview).length;

  const publishedAnswersCount = admin.answers.filter(
    (a) => a.status === "Published"
  ).length;

  const extractedPapersCount = admin.papers.filter(
    (p) => p.status === "Extracted" || p.status === "Grouped"
  ).length;

  const metrics = [
    {
      label: "Total Universities",
      value: admin.universities.length,
      sub: `${admin.schemes.length} active schemes`,
      icon: Building2,
      tone: "bg-[#EEF2FF] text-[#4F46E5]",
    },
    {
      label: "Branches & Semesters",
      value: `${admin.branches.length} / ${admin.semesters.length}`,
      sub: "Branches / Semesters",
      icon: Layers,
      tone: "bg-[#EEF2FF] text-[#4F46E5]",
    },
    {
      label: "Subjects & Chapters",
      value: `${admin.subjects.length} / ${admin.chapters.length}`,
      sub: `${admin.topics.length} syllabus topics`,
      icon: BookOpen,
      tone: "bg-[#EEF2FF] text-[#4F46E5]",
    },
    {
      label: "Uploaded Question Papers",
      value: admin.papers.length,
      sub: `${extractedPapersCount} extracted`,
      icon: FileUp,
      tone: "bg-[#EEF2FF] text-[#4F46E5]",
    },
    {
      label: "Extracted Questions",
      value: admin.extractedQuestions.length + admin.questionGroups.length,
      sub: `${admin.questionGroups.length} master groups`,
      icon: FileText,
      tone: "bg-slate-100 text-[#111B35]",
    },
    {
      label: "Awaiting Verification",
      value: awaitingVerificationCount,
      sub: "Queued or flagged matches",
      icon: AlertTriangle,
      tone: "bg-amber-50 text-amber-700",
    },
    {
      label: "Published Answers",
      value: publishedAnswersCount,
      sub: `Out of ${admin.answers.length} managed`,
      icon: CheckCircle2,
      tone: "bg-emerald-50 text-emerald-700",
    },
    {
      label: "Processing Status",
      value:
        admin.papers.some((p) => p.status === "Extracted")
          ? "Ready for Review"
          : "All Synced",
      sub: `${admin.papers.filter((p) => p.status === "Grouped").length} grouped papers`,
      icon: Activity,
      tone: "bg-emerald-50 text-emerald-700",
    },
  ] as const;

  return (
    <AdminShell>
      <div className="space-y-8">
        {/* Header */}
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="font-display text-2xl font-extrabold text-[#111B35] sm:text-3xl">
              Admin Overview
            </h1>
            <p className="text-sm text-[#475569]">
              Monitor academic taxonomy, PDF extraction queues, semantic
              question grouping, and answer publishing status.
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            <Button variant="outline" size="sm" asChild>
              <Link href="/admin/academics">
                <FolderKanban className="h-4 w-4 text-[#4F46E5]" aria-hidden="true" />
                Manage Academics
              </Link>
            </Button>
            <Button variant="primary" size="sm" asChild>
              <Link href="/admin/papers">
                <FileUp className="h-4 w-4" aria-hidden="true" />
                Upload PYQ Paper
              </Link>
            </Button>
          </div>
        </div>

        {/* Step 11 KPI Grid */}
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {metrics.map((m) => {
            const Icon = m.icon;
            return (
              <Card key={m.label}>
                <CardContent className="flex items-start justify-between gap-3 p-5">
                  <div className="space-y-1">
                    <p className="text-xs font-semibold text-[#64748B]">
                      {m.label}
                    </p>
                    <p className="font-display text-2xl font-extrabold text-[#111B35]">
                      {m.value}
                    </p>
                    <p className="text-xs text-[#475569]">{m.sub}</p>
                  </div>
                  <div
                    className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${m.tone}`}
                  >
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Pipeline Status Cards */}
        <div className="grid gap-6 lg:grid-cols-12">
          {/* Paper Processing Queue */}
          <Card className="lg:col-span-7">
            <CardHeader className="border-b border-[#F1F5F9]">
              <div className="flex items-center justify-between">
                <CardTitle className="text-base">
                  Paper Processing Status
                </CardTitle>
                <Link
                  href="/admin/papers"
                  className="text-xs font-semibold text-[#4F46E5] hover:underline"
                >
                  Open Paper Manager →
                </Link>
              </div>
            </CardHeader>
            <CardContent className="divide-y divide-[#F1F5F9] pt-2">
              {admin.papers.slice(0, 5).map((paper) => {
                const sub = admin.subjects.find((s) => s.id === paper.subjectId);
                return (
                  <div
                    key={paper.id}
                    className="flex flex-wrap items-center justify-between gap-3 py-3.5"
                  >
                    <div className="min-w-0 space-y-0.5">
                      <p className="truncate font-mono text-xs font-semibold text-[#111B35]">
                        {paper.fileName}
                      </p>
                      <p className="text-xs text-[#64748B]">
                        {sub?.code ?? paper.subjectId} · {paper.session}{" "}
                        {paper.year}
                      </p>
                    </div>
                    <Badge
                      variant={
                        paper.status === "Grouped" ? "success" : "indigo"
                      }
                    >
                      {paper.status}
                    </Badge>
                  </div>
                );
              })}
            </CardContent>
          </Card>

          {/* Answer Verification Pipeline */}
          <Card className="lg:col-span-5">
            <CardHeader className="border-b border-[#F1F5F9]">
              <div className="flex items-center justify-between">
                <CardTitle className="text-base">
                  Answer Lifecycle Counts
                </CardTitle>
                <Link
                  href="/admin/answers"
                  className="text-xs font-semibold text-[#4F46E5] hover:underline"
                >
                  Manage →
                </Link>
              </div>
            </CardHeader>
            <CardContent className="space-y-3 pt-4">
              {ANSWER_WORKFLOW_STEPS.map((status) => {
                const count = admin.answers.filter(
                  (a) => a.status === status
                ).length;
                return (
                  <div
                    key={status}
                    className="flex items-center justify-between rounded-xl border border-[#F1F5F9] bg-[#F8FAFC] px-4 py-2.5"
                  >
                    <span className="text-sm font-medium text-[#111B35]">
                      {status}
                    </span>
                    <Badge
                      variant={
                        status === "Published"
                          ? "success"
                          : status === "Under Review"
                            ? "warning"
                            : status === "AI Generated"
                              ? "indigo"
                              : "default"
                      }
                    >
                      {count}
                    </Badge>
                  </div>
                );
              })}
            </CardContent>
          </Card>
        </div>

        {/* Action Shortcuts */}
        <div className="grid gap-4 md:grid-cols-3">
          <Card interactive>
            <CardContent className="space-y-3 p-5">
              <GitMerge className="h-5 w-5 text-[#4F46E5]" aria-hidden="true" />
              <h2 className="font-display text-base font-bold text-[#111B35]">
                Review Flagged Matches
              </h2>
              <p className="text-xs leading-relaxed text-[#475569]">
                Merge, separate, or edit uncertain semantic matches before
                publishing to students.
              </p>
              <Button variant="secondary" size="sm" asChild>
                <Link href="/admin/grouping">
                  Open Grouping Queue
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </Button>
            </CardContent>
          </Card>

          <Card interactive>
            <CardContent className="space-y-3 p-5">
              <FileCheck2 className="h-5 w-5 text-[#4F46E5]" aria-hidden="true" />
              <h2 className="font-display text-base font-bold text-[#111B35]">
                Verify &amp; Publish Answers
              </h2>
              <p className="text-xs leading-relaxed text-[#475569]">
                Generate AI drafts, attach diagrams/tables and references, and
                advance answers to Published.
              </p>
              <Button variant="secondary" size="sm" asChild>
                <Link href="/admin/answers">
                  Open Answer Studio
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </Button>
            </CardContent>
          </Card>

          <Card interactive>
            <CardContent className="space-y-3 p-5">
              <FolderKanban className="h-5 w-5 text-[#4F46E5]" aria-hidden="true" />
              <h2 className="font-display text-base font-bold text-[#111B35]">
                Academic Structure CRUD
              </h2>
              <p className="text-xs leading-relaxed text-[#475569]">
                Add or edit Universities, Branches, Schemes, Semesters,
                Subjects, Chapters, and Topics.
              </p>
              <Button variant="secondary" size="sm" asChild>
                <Link href="/admin/academics">
                  Open Taxonomy CRUD
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </AdminShell>
  );
}
