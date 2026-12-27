"use client";

import { Download, FileDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import { recordDownloadedAnswer } from "@/lib/student-store";

interface PrintAnswerButtonProps {
  questionId?: string;
  markdownExport?: {
    filename: string;
    content: string;
  };
}

export function PrintAnswerButton({
  questionId,
  markdownExport,
}: PrintAnswerButtonProps) {
  function handlePrint() {
    if (questionId) {
      recordDownloadedAnswer(questionId);
    }
    window.print();
  }

  function handleDownloadMarkdown() {
    if (!markdownExport) return;
    if (questionId) {
      recordDownloadedAnswer(questionId);
    }
    const blob = new Blob([markdownExport.content], {
      type: "text/markdown;charset=utf-8",
    });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = markdownExport.filename;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  }

  return (
    <div className="flex flex-wrap items-center gap-2 print:hidden">
      {markdownExport && (
        <Button
          type="button"
          variant="outline"
          size="sm"
          onClick={handleDownloadMarkdown}
        >
          <FileDown className="h-3.5 w-3.5" aria-hidden="true" />
          Download Notes (.md)
        </Button>
      )}
      <Button
        type="button"
        variant="primary"
        size="sm"
        onClick={handlePrint}
      >
        <Download className="h-3.5 w-3.5" aria-hidden="true" />
        Download Answer PDF
      </Button>
    </div>
  );
}
