"use client";

import { useEffect } from "react";
import { recordQuestionVisit, recordSubjectVisit } from "@/lib/student-store";

export function SubjectVisitTracker({ subjectSlug }: { subjectSlug: string }) {
  useEffect(() => {
    recordSubjectVisit(subjectSlug);
  }, [subjectSlug]);

  return null;
}

export function QuestionVisitTracker({ questionId }: { questionId: string }) {
  useEffect(() => {
    recordQuestionVisit(questionId);
  }, [questionId]);

  return null;
}
