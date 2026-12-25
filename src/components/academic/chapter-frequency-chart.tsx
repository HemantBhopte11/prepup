"use client";

import { useState } from "react";
import Link from "next/link";
import { BarChart3 } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { cn } from "@/lib/utils";

export interface ChapterChartDatum {
  chapterId: string;
  chapterSlug: string;
  chapterNumber: number;
  title: string;
  totalQuestions: number;
  highPriorityCount: number;
  avgPaperFrequencyPct: number;
}

interface ChapterFrequencyChartProps {
  subjectSlug: string;
  data: readonly ChapterChartDatum[];
}

export function ChapterFrequencyChart({
  subjectSlug,
  data,
}: ChapterFrequencyChartProps) {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const selected = data[selectedIndex] ?? data[0];
  const maxPct = Math.max(100, ...data.map((d) => d.avgPaperFrequencyPct));

  return (
    <Card>
      <CardHeader className="border-b border-[#F1F5F9]">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <CardTitle className="flex items-center gap-2 text-base sm:text-lg">
            <BarChart3 className="h-4 w-4 text-[#4F46E5]" aria-hidden="true" />
            Chapter-Wise Historical Paper Frequency
          </CardTitle>
          <Badge variant="indigo">Indexed Past Papers</Badge>
        </div>
      </CardHeader>

      <CardContent className="space-y-6 pt-6">
        {/* Interactive Horizontal/Vertical Responsive Bar Comparison */}
        <div className="space-y-3.5">
          {data.map((item, idx) => {
            const isSelected = idx === selectedIndex;
            const widthPct = Math.max(
              10,
              Math.round((item.avgPaperFrequencyPct / maxPct) * 100)
            );
            return (
              <button
                key={item.chapterId}
                type="button"
                onClick={() => setSelectedIndex(idx)}
                className={cn(
                  "block w-full rounded-xl border p-3 text-left transition-all",
                  isSelected
                    ? "border-[#4F46E5] bg-[#EEF2FF]/50 ring-1 ring-[#4F46E5]/30"
                    : "border-[#F1F5F9] bg-[#F8FAFC] hover:border-[#CBD5E1]"
                )}
              >
                <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
                  <div className="flex min-w-0 items-center gap-2">
                    <span className="rounded-md bg-[#111B35] px-2 py-0.5 font-mono text-[11px] font-semibold text-white">
                      Unit {item.chapterNumber}
                    </span>
                    <span className="truncate text-sm font-semibold text-[#111B35]">
                      {item.title}
                    </span>
                  </div>
                  <div className="flex items-center gap-2 font-mono text-xs">
                    <span className="text-[#64748B]">
                      {item.totalQuestions} Qs
                    </span>
                    <span className="font-bold text-[#4F46E5]">
                      {item.avgPaperFrequencyPct}% avg freq
                    </span>
                  </div>
                </div>

                <div className="h-2.5 w-full overflow-hidden rounded-full bg-[#E2E8F0]">
                  <div
                    className={cn(
                      "h-full rounded-full transition-all duration-300",
                      isSelected
                        ? "bg-gradient-to-r from-[#4F46E5] to-[#6366F1]"
                        : "bg-[#111B35]/75"
                    )}
                    style={{ width: `${widthPct}%` }}
                  />
                </div>
              </button>
            );
          })}
        </div>

        {/* Selected Chapter Insight Bar */}
        {selected && (
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[#E0E7FF] bg-[#EEF2FF]/60 px-4 py-3 text-xs sm:text-sm">
            <div className="space-y-0.5">
              <p className="font-semibold text-[#111B35]">
                Unit {selected.chapterNumber}: {selected.title}
              </p>
              <p className="text-[#475569]">
                {selected.highPriorityCount} high-priority questions ·{" "}
                {selected.avgPaperFrequencyPct}% average historical appearance rate
              </p>
            </div>
            <Link
              href={`/subjects/${subjectSlug}/chapters/${selected.chapterSlug}`}
              className="font-semibold text-[#4F46E5] hover:underline"
            >
              Open Unit →
            </Link>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
