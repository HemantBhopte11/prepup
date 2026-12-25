"use client";

import { CheckCircle2, Circle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { toggleStudiedQuestion, useStudentState } from "@/lib/student-store";
import { cn } from "@/lib/utils";

interface StudiedButtonProps {
  questionId: string;
  size?: "sm" | "md";
  className?: string;
}

export function StudiedButton({
  questionId,
  size = "sm",
  className,
}: StudiedButtonProps) {
  const student = useStudentState();
  const studied = student.studiedQuestionIds.includes(questionId);

  return (
    <Button
      type="button"
      variant={studied ? "secondary" : "outline"}
      size={size}
      onClick={() => toggleStudiedQuestion(questionId)}
      aria-pressed={studied}
      className={cn(
        "print:hidden",
        studied && "border-emerald-200 bg-emerald-50 text-emerald-800 hover:bg-emerald-100",
        className
      )}
    >
      {studied ? (
        <CheckCircle2 className="h-3.5 w-3.5 text-emerald-700" aria-hidden="true" />
      ) : (
        <Circle className="h-3.5 w-3.5 text-[#64748B]" aria-hidden="true" />
      )}
      <span>{studied ? "Studied" : "Mark Studied"}</span>
    </Button>
  );
}
