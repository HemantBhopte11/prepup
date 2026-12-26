"use client";

import { useMemo, useState } from "react";
import {
  ArrowRight,
  BookMarked,
  CheckCircle2,
  Plus,
  Sparkles,
  Table2,
  Trash2,
} from "lucide-react";
import { DiagramRenderer } from "@/components/academic/diagram-renderer";
import { AdminShell } from "@/components/admin/admin-shell";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { ANSWER_WORKFLOW_STEPS } from "@/config/brand";
import {
  generateAiAnswerForId,
  updateManagedAnswer,
  useAdminState,
} from "@/lib/admin-store";
import { cn } from "@/lib/utils";
import type { AnswerLifecycleStatus, DiagramKind } from "@/types/academic";

const DIAGRAM_OPTIONS: readonly { value: DiagramKind | ""; label: string }[] = [
  { value: "", label: "No Diagram" },
  { value: "avl-rotations", label: "AVL Tree Rotations" },
  { value: "stack-queue", label: "Stack Operator Flow" },
  { value: "dijkstra-graph", label: "Dijkstra Shortest Path Graph" },
  { value: "linked-list", label: "Doubly Linked List Pointers" },
  { value: "bst-traversal", label: "Binary Tree Reconstruction" },
  { value: "divide-conquer", label: "Quick Sort Partition Tree" },
  { value: "dbms-normalization", label: "DBMS Normal Form Hierarchy" },
] as const;

export default function AdminAnswersPage() {
  const admin = useAdminState();
  const [statusFilter, setStatusFilter] = useState<
    "ALL" | AnswerLifecycleStatus
  >("ALL");
  const [selectedId, setSelectedId] = useState<string>(
    admin.answers[0]?.id ?? ""
  );
  const [newRef, setNewRef] = useState("");
  const [newRowCol1, setNewRowCol1] = useState("");
  const [newRowCol2, setNewRowCol2] = useState("");
  const [newRowCol3, setNewRowCol3] = useState("");
  const [generating, setGenerating] = useState(false);

  const filteredAnswers = useMemo(
    () =>
      admin.answers.filter(
        (a) => statusFilter === "ALL" || a.status === statusFilter
      ),
    [admin.answers, statusFilter]
  );

  const activeAnswer =
    filteredAnswers.find((a) => a.id === selectedId) ??
    filteredAnswers[0] ??
    admin.answers[0];

  function getNextStatus(
    cur: AnswerLifecycleStatus
  ): AnswerLifecycleStatus | null {
    const idx = ANSWER_WORKFLOW_STEPS.indexOf(cur);
    if (idx < 0 || idx >= ANSWER_WORKFLOW_STEPS.length - 1) return null;
    return ANSWER_WORKFLOW_STEPS[idx + 1];
  }

  async function handleGenerateAiAnswer() {
    if (!activeAnswer || generating) return;
    setGenerating(true);
    try {
      const res = await fetch("/api/ai/generate-answer", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          subjectCode: activeAnswer.subjectId.toUpperCase(),
          question: activeAnswer.masterQuestion,
          marks: 7,
        }),
      });
      if (res.ok) {
        const data = (await res.json()) as {
          summary?: string;
          body?: string;
        };
        updateManagedAnswer(activeAnswer.id, {
          status: "AI Generated",
          summary: data.summary || activeAnswer.summary,
          body: data.body || activeAnswer.body,
        });
      } else {
        generateAiAnswerForId(activeAnswer.id);
      }
    } catch {
      generateAiAnswerForId(activeAnswer.id);
    } finally {
      setGenerating(false);
    }
  }

  function handleAddReference() {
    if (!activeAnswer || !newRef.trim()) return;
    updateManagedAnswer(activeAnswer.id, {
      references: [...activeAnswer.references, newRef.trim()],
    });
    setNewRef("");
  }

  function handleAddTableRow() {
    if (!activeAnswer || (!newRowCol1.trim() && !newRowCol2.trim())) return;
    const baseTable = activeAnswer.table ?? {
      headers: ["Concept / Case", "Rule / Condition", "Complexity / Note"],
      rows: [],
    };
    updateManagedAnswer(activeAnswer.id, {
      table: {
        headers: baseTable.headers,
        rows: [
          ...baseTable.rows,
          [newRowCol1.trim(), newRowCol2.trim(), newRowCol3.trim()],
        ],
      },
    });
    setNewRowCol1("");
    setNewRowCol2("");
    setNewRowCol3("");
  }

  return (
    <AdminShell>
      <div className="space-y-8">
        <div>
          <h1 className="font-display text-2xl font-extrabold text-[#111B35]">
            Answer Management &amp; Publishing Workflow
          </h1>
          <p className="text-sm text-[#475569]">
            Generate exam-ready AI drafts, attach diagrams, tables, and
            references, and advance answers through{" "}
            <strong>
              Draft → AI Generated → Under Review → Verified → Published
            </strong>
            .
          </p>
        </div>

        {/* Status Filter Pipeline */}
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setStatusFilter("ALL")}
            className={cn(
              "rounded-xl border px-3.5 py-2 text-xs font-semibold transition-colors",
              statusFilter === "ALL"
                ? "border-[#111B35] bg-[#111B35] text-white"
                : "border-[#E2E8F0] bg-white text-[#475569]"
            )}
          >
            All ({admin.answers.length})
          </button>
          {ANSWER_WORKFLOW_STEPS.map((st) => {
            const count = admin.answers.filter((a) => a.status === st).length;
            return (
              <button
                key={st}
                type="button"
                onClick={() => setStatusFilter(st)}
                className={cn(
                  "rounded-xl border px-3.5 py-2 text-xs font-semibold transition-colors",
                  statusFilter === st
                    ? "border-[#4F46E5] bg-[#4F46E5] text-white"
                    : "border-[#E2E8F0] bg-white text-[#475569]"
                )}
              >
                {st} ({count})
              </button>
            );
          })}
        </div>

        <div className="grid gap-6 lg:grid-cols-12">
          {/* Answer Queue List */}
          <Card className="lg:col-span-4">
            <CardHeader className="border-b border-[#F1F5F9]">
              <CardTitle className="text-base">
                Questions ({filteredAnswers.length})
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-2 pt-4">
              {filteredAnswers.map((ans) => (
                <button
                  key={ans.id}
                  type="button"
                  onClick={() => setSelectedId(ans.id)}
                  className={cn(
                    "w-full rounded-xl border p-3 text-left transition-colors",
                    activeAnswer?.id === ans.id
                      ? "border-[#4F46E5] bg-[#EEF2FF]/65"
                      : "border-[#E2E8F0] bg-[#F8FAFC] hover:bg-white"
                  )}
                >
                  <div className="mb-1.5 flex items-center justify-between gap-2">
                    <span className="font-mono text-[11px] font-bold text-[#64748B]">
                      {ans.subjectId.toUpperCase()}
                    </span>
                    <Badge
                      variant={
                        ans.status === "Published"
                          ? "success"
                          : ans.status === "Under Review"
                            ? "warning"
                            : ans.status === "AI Generated"
                              ? "indigo"
                              : "default"
                      }
                    >
                      {ans.status}
                    </Badge>
                  </div>
                  <p className="line-clamp-2 text-xs font-semibold text-[#111B35]">
                    {ans.masterQuestion}
                  </p>
                </button>
              ))}
            </CardContent>
          </Card>

          {/* Answer Studio Editor */}
          {activeAnswer && (
            <Card className="lg:col-span-8">
              <CardHeader className="border-b border-[#F1F5F9]">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="space-y-1">
                    <Badge variant="navy" className="font-mono">
                      {activeAnswer.subjectId.toUpperCase()} ·{" "}
                      {activeAnswer.status}
                    </Badge>
                    <CardTitle className="text-base leading-snug">
                      {activeAnswer.masterQuestion}
                    </CardTitle>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    <Button
                      type="button"
                      variant="secondary"
                      size="sm"
                      disabled={generating}
                      onClick={handleGenerateAiAnswer}
                    >
                      <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                      {generating ? "Generating..." : "Generate AI Answer"}
                    </Button>

                    {getNextStatus(activeAnswer.status) && (
                      <Button
                        type="button"
                        variant="primary"
                        size="sm"
                        onClick={() => {
                          const next = getNextStatus(activeAnswer.status);
                          if (next) {
                            updateManagedAnswer(activeAnswer.id, {
                              status: next,
                            });
                          }
                        }}
                      >
                        Move to {getNextStatus(activeAnswer.status)}
                        <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </Button>
                    )}
                  </div>
                </div>
              </CardHeader>

              <CardContent className="space-y-6 pt-5">
                {/* Workflow Stepper */}
                <div className="flex flex-wrap items-center gap-1.5 rounded-xl border border-[#F1F5F9] bg-[#F8FAFC] p-3">
                  {ANSWER_WORKFLOW_STEPS.map((st, idx) => {
                    const currentIdx = ANSWER_WORKFLOW_STEPS.indexOf(
                      activeAnswer.status
                    );
                    const reached = idx <= currentIdx;
                    return (
                      <button
                        key={st}
                        type="button"
                        onClick={() =>
                          updateManagedAnswer(activeAnswer.id, { status: st })
                        }
                        className={cn(
                          "inline-flex items-center gap-1 rounded-lg px-2.5 py-1 text-xs font-semibold transition-colors",
                          st === activeAnswer.status
                            ? "bg-[#4F46E5] text-white"
                            : reached
                              ? "bg-emerald-50 text-emerald-700"
                              : "bg-white text-[#64748B]"
                        )}
                      >
                        {reached && (
                          <CheckCircle2 className="h-3 w-3" aria-hidden="true" />
                        )}
                        {st}
                      </button>
                    );
                  })}
                </div>

                {/* Summary & Detailed Body */}
                <label className="block space-y-1.5">
                  <span className="text-xs font-semibold text-[#111B35]">
                    Executive Summary
                  </span>
                  <textarea
                    rows={2}
                    value={activeAnswer.summary}
                    onChange={(e) =>
                      updateManagedAnswer(activeAnswer.id, {
                        summary: e.target.value,
                      })
                    }
                    className="w-full rounded-xl border border-[#E2E8F0] bg-white p-3 text-sm text-[#111B35]"
                  />
                </label>

                <label className="block space-y-1.5">
                  <span className="text-xs font-semibold text-[#111B35]">
                    Structured Exam-Ready Answer Content
                  </span>
                  <textarea
                    rows={7}
                    value={activeAnswer.body}
                    onChange={(e) =>
                      updateManagedAnswer(activeAnswer.id, {
                        body: e.target.value,
                      })
                    }
                    className="w-full rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-3 font-mono text-xs leading-relaxed text-[#111B35] focus:bg-white"
                  />
                </label>

                {/* Diagram Attachment */}
                <div className="space-y-3 rounded-xl border border-[#E2E8F0] p-4">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-xs font-semibold text-[#111B35]">
                      Attached Diagram / Flowchart
                    </span>
                    <select
                      aria-label="Diagram attachment"
                      value={activeAnswer.diagramKind}
                      onChange={(e) =>
                        updateManagedAnswer(activeAnswer.id, {
                          diagramKind: e.target.value as DiagramKind | "",
                        })
                      }
                      className="h-9 rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] px-3 text-xs font-medium text-[#111B35]"
                    >
                      {DIAGRAM_OPTIONS.map((opt) => (
                        <option key={opt.label} value={opt.value}>
                          {opt.label}
                        </option>
                      ))}
                    </select>
                  </div>

                  {activeAnswer.diagramKind && (
                    <DiagramRenderer
                      kind={activeAnswer.diagramKind}
                      title="Attached Answer Diagram"
                      caption="Live diagram preview attached to the student answer sheet."
                    />
                  )}
                </div>

                {/* Comparison Table Builder */}
                <div className="space-y-3 rounded-xl border border-[#E2E8F0] p-4">
                  <p className="flex items-center gap-1.5 text-xs font-semibold text-[#111B35]">
                    <Table2 className="h-4 w-4 text-[#4F46E5]" aria-hidden="true" />
                    Attached Comparison / Complexity Table
                  </p>

                  {activeAnswer.table && activeAnswer.table.rows.length > 0 && (
                    <div className="overflow-x-auto rounded-lg border border-[#E2E8F0]">
                      <table className="w-full text-left text-xs">
                        <thead className="bg-[#F8FAFC] text-[#111B35]">
                          <tr>
                            {activeAnswer.table.headers.map((h) => (
                              <th key={h} className="px-3 py-2 font-semibold">
                                {h}
                              </th>
                            ))}
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-[#F1F5F9]">
                          {activeAnswer.table.rows.map((row, idx) => (
                            <tr key={idx}>
                              {row.map((cell, ci) => (
                                <td key={ci} className="px-3 py-2 text-[#475569]">
                                  {cell}
                                </td>
                              ))}
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  )}

                  <div className="grid gap-2 sm:grid-cols-4">
                    <Input
                      value={newRowCol1}
                      onChange={(e) => setNewRowCol1(e.target.value)}
                      placeholder="Col 1 (e.g., Best)"
                    />
                    <Input
                      value={newRowCol2}
                      onChange={(e) => setNewRowCol2(e.target.value)}
                      placeholder="Col 2 (Condition)"
                    />
                    <Input
                      value={newRowCol3}
                      onChange={(e) => setNewRowCol3(e.target.value)}
                      placeholder="Col 3 (O(n log n))"
                    />
                    <Button
                      type="button"
                      variant="outline"
                      onClick={handleAddTableRow}
                    >
                      <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                      Add Row
                    </Button>
                  </div>
                </div>

                {/* References */}
                <div className="space-y-3 rounded-xl border border-[#E2E8F0] p-4">
                  <p className="flex items-center gap-1.5 text-xs font-semibold text-[#111B35]">
                    <BookMarked className="h-4 w-4 text-[#4F46E5]" aria-hidden="true" />
                    Attached Academic References
                  </p>
                  <div className="space-y-2">
                    {activeAnswer.references.map((ref, idx) => (
                      <div
                        key={`${ref}-${idx}`}
                        className="flex items-center justify-between gap-2 rounded-lg bg-[#F8FAFC] px-3 py-2 text-xs text-[#111B35]"
                      >
                        <span>{ref}</span>
                        <button
                          type="button"
                          aria-label={`Remove reference ${ref}`}
                          onClick={() =>
                            updateManagedAnswer(activeAnswer.id, {
                              references: activeAnswer.references.filter(
                                (_, i) => i !== idx
                              ),
                            })
                          }
                          className="text-rose-600 hover:text-rose-700"
                        >
                          <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                        </button>
                      </div>
                    ))}
                  </div>
                  <div className="flex gap-2">
                    <Input
                      value={newRef}
                      onChange={(e) => setNewRef(e.target.value)}
                      placeholder="Add textbook or syllabus reference..."
                    />
                    <Button
                      type="button"
                      variant="outline"
                      onClick={handleAddReference}
                    >
                      Attach
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </AdminShell>
  );
}
