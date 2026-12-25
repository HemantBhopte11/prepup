"use client";

import { useMemo, useState } from "react";
import { Flame, Layers } from "lucide-react";
import { QuestionCard } from "@/components/academic/question-card";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import type { MasterQuestionItem } from "@/types/academic";

interface ChapterQuestionExplorerProps {
  subjectCode: string;
  chapterTitle: string;
  topics: readonly string[];
  questions: readonly MasterQuestionItem[];
}

export function ChapterQuestionExplorer({
  subjectCode,
  chapterTitle,
  topics,
  questions,
}: ChapterQuestionExplorerProps) {
  const [selectedTopic, setSelectedTopic] = useState<string>("ALL");

  const frequentQuestions = useMemo(
    () =>
      questions.filter(
        (q) => q.priority === "high" || q.appearedInPapers >= 3
      ),
    [questions]
  );

  const visibleTopics = useMemo(() => {
    if (selectedTopic === "ALL") return topics;
    return topics.filter((t) => t === selectedTopic);
  }, [topics, selectedTopic]);

  return (
    <div className="space-y-10">
      {/* Frequently Asked Highlights */}
      {frequentQuestions.length > 0 && (
        <div className="rounded-2xl border border-[#E0E7FF] bg-[#EEF2FF]/45 p-5 sm:p-6">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <Flame className="h-4 w-4 text-rose-600" aria-hidden="true" />
              <h2 className="font-display text-lg font-bold text-[#111B35]">
                Frequently Asked Questions in This Chapter
              </h2>
            </div>
            <Badge variant="priority-high">
              {frequentQuestions.length} High-Repeat{" "}
              {frequentQuestions.length === 1 ? "Question" : "Questions"}
            </Badge>
          </div>
          <div className="grid gap-4 lg:grid-cols-2">
            {frequentQuestions.map((q) => (
              <QuestionCard
                key={`freq-${q.id}`}
                question={q}
                subjectCode={subjectCode}
                chapterLabel={chapterTitle}
              />
            ))}
          </div>
        </div>
      )}

      {/* Topic Filter Chips */}
      <div className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="flex items-center gap-2 font-display text-xl font-bold text-[#111B35]">
            <Layers className="h-5 w-5 text-[#4F46E5]" aria-hidden="true" />
            Questions Arranged Topic-Wise
          </h2>
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => setSelectedTopic("ALL")}
              className={cn(
                "rounded-xl border px-3 py-1.5 text-xs font-semibold transition-colors",
                selectedTopic === "ALL"
                  ? "border-[#4F46E5] bg-[#4F46E5] text-white"
                  : "border-[#E2E8F0] bg-white text-[#475569] hover:text-[#111B35]"
              )}
            >
              All Topics ({questions.length})
            </button>
            {topics.map((topic) => (
              <button
                key={topic}
                type="button"
                onClick={() => setSelectedTopic(topic)}
                className={cn(
                  "rounded-xl border px-3 py-1.5 text-xs font-semibold transition-colors",
                  selectedTopic === topic
                    ? "border-[#4F46E5] bg-[#4F46E5] text-white"
                    : "border-[#E2E8F0] bg-white text-[#475569] hover:text-[#111B35]"
                )}
              >
                {topic}
              </button>
            ))}
          </div>
        </div>

        {/* Topic-grouped Question Lists */}
        <div className="space-y-8">
          {visibleTopics.map((topic) => {
            const topicQuestions = questions.filter((q) => q.topic === topic);
            return (
              <div key={topic} className="space-y-4">
                <div className="flex items-center justify-between border-b border-[#E2E8F0] pb-2">
                  <h3 className="font-display text-base font-bold text-[#111B35] sm:text-lg">
                    {topic}
                  </h3>
                  <span className="font-mono text-xs text-[#64748B]">
                    {topicQuestions.length}{" "}
                    {topicQuestions.length === 1 ? "question" : "questions"}
                  </span>
                </div>

                {topicQuestions.length === 0 ? (
                  <Card>
                    <CardContent className="p-5 text-sm text-[#64748B]">
                      Additional master questions for <strong>{topic}</strong>{" "}
                      are queued in the upcoming content upload phase.
                    </CardContent>
                  </Card>
                ) : (
                  <div className="grid gap-5 lg:grid-cols-2">
                    {topicQuestions.map((q) => (
                      <QuestionCard
                        key={q.id}
                        question={q}
                        subjectCode={subjectCode}
                        chapterLabel={chapterTitle}
                      />
                    ))}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
