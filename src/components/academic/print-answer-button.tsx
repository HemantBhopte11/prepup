"use client";

import { Download } from "lucide-react";
import { Button } from "@/components/ui/button";
import { recordDownloadedAnswer } from "@/lib/student-store";

interface PrintAnswerButtonProps {
  questionId?: string;
}

export function PrintAnswerButton({ questionId }: PrintAnswerButtonProps) {
  function handlePrint() {
    if (questionId) {
      recordDownloadedAnswer(questionId);
    }
    window.print();
  }

  return (
    <Button
      type="button"
      variant="primary"
      size="sm"
      onClick={handlePrint}
      className="print:hidden"
    >
      <Download className="h-3.5 w-3.5" aria-hidden="true" />
      Download Answer PDF
    </Button>
  );
}
