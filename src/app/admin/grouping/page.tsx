"use client";

import { useMemo, useState } from "react";
import {
  AlertTriangle,
  CheckCircle2,
  Flag,
  GitMerge,
  Plus,
  Scissors,
} from "lucide-react";
import { AdminShell } from "@/components/admin/admin-shell";
import { PriorityBadge } from "@/components/academic/priority-badge";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import {
  createGroupFromExtracted,
  mergeExtractedIntoGroup,
  separateVariationFromGroup,
  toggleExtractedFlag,
  updateQuestionGroup,
  useAdminState,
} from "@/lib/admin-store";
import { cn } from "@/lib/utils";
import type { PriorityLevel } from "@/types/academic";

type QueueFilter = "all" | "flagged" | "grouped";

export default function AdminGroupingPage() {
  const admin = useAdminState();
  const [filter, setFilter] = useState<QueueFilter>("all");
  const [mergeTargetMap, setMergeTargetMap] = useState<Record<string, string>>(
    {}
  );

  const visibleQueue = useMemo(() => {
    return admin.extractedQuestions.filter((q) => {
      if (filter === "flagged") return q.status === "Flagged";
      if (filter === "grouped") return q.status === "Grouped";
      return true;
    });
  }, [admin.extractedQuestions, filter]);

  return (
    <AdminShell>
      <div className="space-y-8">
        <div>
          <h1 className="font-display text-2xl font-extrabold text-[#111B35]">
            AI Question Grouping &amp; Verification
          </h1>
          <p className="text-sm text-[#475569]">
            Consolidate semantically similar paper questions into Master
            Questions while preserving original year wording and marks, and flag
            uncertain matches for review.
          </p>
        </div>

        {/* Queue Filter Tabs */}
        <div className="flex flex-wrap gap-2">
          {(
            [
              {
                id: "all",
                label: `All Extracted (${admin.extractedQuestions.length})`,
              },
              {
                id: "flagged",
                label: `Flagged Uncertain (${
                  admin.extractedQuestions.filter((q) => q.status === "Flagged")
                    .length
                })`,
              },
              {
                id: "grouped",
                label: `Grouped (${
                  admin.extractedQuestions.filter((q) => q.status === "Grouped")
                    .length
                })`,
              },
            ] as const
          ).map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setFilter(tab.id)}
              className={cn(
                "rounded-xl border px-3.5 py-2 text-xs font-semibold transition-colors",
                filter === tab.id
                  ? "border-[#4F46E5] bg-[#4F46E5] text-white"
                  : "border-[#E2E8F0] bg-white text-[#475569] hover:text-[#111B35]"
              )}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Extracted Queue */}
        <div className="space-y-4">
          <h2 className="font-display text-lg font-bold text-[#111B35]">
            Semantic Matching Queue
          </h2>

          {visibleQueue.map((ext) => {
            const targetId =
              mergeTargetMap[ext.id] ??
              ext.suggestedGroupId ??
              admin.questionGroups[0]?.id ??
              "";
            const isUncertain = ext.similarityScore < 75;

            return (
              <Card
                key={ext.id}
                className={
                  ext.status === "Flagged"
                    ? "border-amber-300 bg-amber-50/25"
                    : undefined
                }
              >
                <CardContent className="space-y-4 p-5">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex flex-wrap items-center gap-2">
                      <Badge variant="navy" className="font-mono">
                        {ext.session} {ext.year}
                      </Badge>
                      <Badge variant="outline">{ext.marks} Marks</Badge>
                      <Badge
                        variant={
                          isUncertain ? "warning" : "success"
                        }
                      >
                        {isUncertain && (
                          <AlertTriangle className="h-3 w-3" aria-hidden="true" />
                        )}
                        {ext.similarityScore}% semantic similarity
                      </Badge>
                      <Badge
                        variant={
                          ext.status === "Grouped"
                            ? "success"
                            : ext.status === "Flagged"
                              ? "warning"
                              : "indigo"
                        }
                      >
                        {ext.status}
                      </Badge>
                    </div>

                    <Button
                      type="button"
                      variant="ghost"
                      size="sm"
                      onClick={() => toggleExtractedFlag(ext.id)}
                    >
                      <Flag className="h-3.5 w-3.5 text-amber-700" aria-hidden="true" />
                      {ext.status === "Flagged" ? "Unflag" : "Flag Uncertain"}
                    </Button>
                  </div>

                  <p className="rounded-xl border border-[#E2E8F0] bg-white p-3.5 text-sm font-medium text-[#111B35]">
                    &ldquo;{ext.rawWording}&rdquo;
                  </p>

                  {ext.status !== "Grouped" && (
                    <div className="flex flex-col gap-3 border-t border-[#F1F5F9] pt-3 lg:flex-row lg:items-center lg:justify-between">
                      <div className="flex flex-1 flex-wrap items-center gap-2">
                        <span className="text-xs font-semibold text-[#64748B]">
                          Target Master Group:
                        </span>
                        <select
                          aria-label={`Merge target for ${ext.id}`}
                          value={targetId}
                          onChange={(e) =>
                            setMergeTargetMap((prev) => ({
                              ...prev,
                              [ext.id]: e.target.value,
                            }))
                          }
                          className="h-9 min-w-0 flex-1 rounded-xl border border-[#E2E8F0] bg-white px-3 text-xs font-medium text-[#111B35]"
                        >
                          {admin.questionGroups.map((g) => (
                            <option key={g.id} value={g.id}>
                              {g.masterQuestion.slice(0, 80)}...
                            </option>
                          ))}
                        </select>
                      </div>

                      <div className="flex flex-wrap gap-2">
                        <Button
                          type="button"
                          variant="primary"
                          size="sm"
                          disabled={!targetId}
                          onClick={() => mergeExtractedIntoGroup(ext.id, targetId)}
                        >
                          <GitMerge className="h-3.5 w-3.5" aria-hidden="true" />
                          Merge into Group
                        </Button>
                        <Button
                          type="button"
                          variant="outline"
                          size="sm"
                          onClick={() => createGroupFromExtracted(ext.id)}
                        >
                          <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                          Create New Master Question
                        </Button>
                      </div>
                    </div>
                  )}
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Master Question Groups with Variations */}
        <div className="space-y-4">
          <h2 className="font-display text-lg font-bold text-[#111B35]">
            Master Question Groups ({admin.questionGroups.length})
          </h2>

          {admin.questionGroups.map((group) => (
            <Card key={group.id}>
              <CardHeader className="border-b border-[#F1F5F9]">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex flex-wrap items-center gap-2">
                    <PriorityBadge priority={group.priority} />
                    <Badge variant="indigo">
                      {group.variations.length} preserved{" "}
                      {group.variations.length === 1
                        ? "variation"
                        : "variations"}
                    </Badge>
                    {group.flaggedForReview && (
                      <Badge variant="warning">Manual Review Flagged</Badge>
                    )}
                  </div>

                  <div className="flex items-center gap-2">
                    <select
                      aria-label={`Priority for ${group.id}`}
                      value={group.priority}
                      onChange={(e) =>
                        updateQuestionGroup(group.id, {
                          priority: e.target.value as PriorityLevel,
                        })
                      }
                      className="h-8 rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] px-2 text-xs font-semibold text-[#111B35]"
                    >
                      <option value="high">High Priority</option>
                      <option value="medium">Medium Priority</option>
                      <option value="standard">Core Concept</option>
                    </select>
                    <Button
                      type="button"
                      variant="outline"
                      size="sm"
                      onClick={() =>
                        updateQuestionGroup(group.id, {
                          flaggedForReview: !group.flaggedForReview,
                        })
                      }
                    >
                      {group.flaggedForReview ? (
                        <>
                          <CheckCircle2 className="h-3.5 w-3.5 text-emerald-700" aria-hidden="true" />
                          Approve
                        </>
                      ) : (
                        <>
                          <Flag className="h-3.5 w-3.5 text-amber-700" aria-hidden="true" />
                          Flag
                        </>
                      )}
                    </Button>
                  </div>
                </div>
              </CardHeader>

              <CardContent className="space-y-4 pt-4">
                <div className="space-y-1.5">
                  <span className="text-xs font-semibold text-[#64748B]">
                    Editable Master Question Wording
                  </span>
                  <Input
                    value={group.masterQuestion}
                    onChange={(e) =>
                      updateQuestionGroup(group.id, {
                        masterQuestion: e.target.value,
                      })
                    }
                  />
                </div>

                <div className="space-y-2">
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#64748B]">
                    Preserved Paper Variations (Years &amp; Marks)
                  </p>
                  {group.variations.map((v, idx) => (
                    <div
                      key={`${v.year}-${idx}`}
                      className="flex flex-col justify-between gap-2 rounded-xl border border-[#F1F5F9] bg-[#F8FAFC] p-3 sm:flex-row sm:items-center"
                    >
                      <div className="space-y-1">
                        <div className="flex items-center gap-2">
                          <Badge variant="outline" className="font-mono text-[11px]">
                            {v.session} {v.year}
                          </Badge>
                          <span className="font-mono text-xs text-[#64748B]">
                            {v.marks} Marks
                          </span>
                        </div>
                        <p className="text-xs text-[#111B35]">{v.wording}</p>
                      </div>

                      {group.variations.length > 1 && (
                        <Button
                          type="button"
                          variant="ghost"
                          size="sm"
                          onClick={() => separateVariationFromGroup(group.id, idx)}
                          className="shrink-0 text-xs"
                        >
                          <Scissors className="h-3.5 w-3.5" aria-hidden="true" />
                          Separate
                        </Button>
                      )}
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </AdminShell>
  );
}
