import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { BookmarkButton } from "@/components/academic/bookmark-button";
import { FrequencyPill } from "@/components/academic/frequency-pill";
import { PriorityBadge } from "@/components/academic/priority-badge";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import type { MasterQuestionItem } from "@/types/academic";

interface QuestionCardProps {
  question: MasterQuestionItem;
  subjectCode?: string;
  chapterLabel?: string;
  showBookmark?: boolean;
}

export function QuestionCard({
  question,
  subjectCode,
  chapterLabel,
  showBookmark = true,
}: QuestionCardProps) {
  return (
    <Card interactive className="flex flex-col justify-between">
      <CardHeader className="space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-2">
            {subjectCode && (
              <Badge variant="navy" className="font-mono">
                {subjectCode}
              </Badge>
            )}
            <PriorityBadge priority={question.priority} />
            <Badge variant="success">
              <CheckCircle2 className="h-3 w-3" aria-hidden="true" />
              {question.answerStatus}
            </Badge>
          </div>
          <span className="font-mono text-xs font-semibold text-[#111B35]">
            {question.marks} Marks
          </span>
        </div>

        {(chapterLabel || question.topic) && (
          <p className="text-xs font-medium text-[#64748B]">
            {chapterLabel ? `${chapterLabel} · ${question.topic}` : question.topic}
          </p>
        )}

        <CardTitle className="text-base leading-snug sm:text-lg">
          <Link
            href={`/questions/${question.id}`}
            className="transition-colors hover:text-[#4F46E5] focus-visible:outline-none focus-visible:underline"
          >
            {question.masterQuestion}
          </Link>
        </CardTitle>
      </CardHeader>

      <CardContent className="space-y-3.5">
        <p className="line-clamp-2 text-sm leading-relaxed text-[#475569]">
          {question.answerSummary}
        </p>

        <div className="flex flex-wrap items-center justify-between gap-2.5">
          <FrequencyPill
            appearedInPapers={question.appearedInPapers}
            totalAvailablePapers={question.totalAvailablePapers}
          />
          <div className="flex flex-wrap items-center gap-1.5">
            {question.yearsAsked.map((year) => (
              <Badge key={year} variant="outline" className="font-mono text-[11px]">
                {year}
              </Badge>
            ))}
          </div>
        </div>
      </CardContent>

      <CardFooter className="flex-wrap gap-2.5">
        <span className="text-xs font-medium text-[#64748B]">
          {question.variations.length} paper{" "}
          {question.variations.length === 1 ? "variation" : "variations"}
          {question.diagram ? " · Includes diagram" : ""}
        </span>
        <div className="flex items-center gap-2">
          {showBookmark && <BookmarkButton questionId={question.id} />}
          <Button variant="primary" size="sm" asChild>
            <Link href={`/questions/${question.id}`}>
              View Answer
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </Button>
        </div>
      </CardFooter>
    </Card>
  );
}
