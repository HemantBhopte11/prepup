"use client";

import { useEffect } from "react";
import { Calendar, Clock, FileText, Printer, X } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import type { PyqPaperItem } from "@/types/academic";

interface PaperPreviewModalProps {
  paper: PyqPaperItem | null;
  onClose: () => void;
}

export function PaperPreviewModal({ paper, onClose }: PaperPreviewModalProps) {
  useEffect(() => {
    if (!paper) return;
    function handleKey(event: KeyboardEvent) {
      if (event.key === "Escape") onClose();
    }
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [paper, onClose]);

  if (!paper) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#111B35]/60 p-4 backdrop-blur-xs print:static print:bg-white print:p-0"
      role="dialog"
      aria-modal="true"
      aria-labelledby="paper-preview-title"
      onClick={onClose}
    >
      <div
        className="flex max-h-[90vh] w-full max-w-3xl flex-col overflow-hidden rounded-2xl border border-[#E2E8F0] bg-white shadow-2xl print:max-h-none print:border-none print:shadow-none"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#E2E8F0] bg-[#F8FAFC] px-6 py-4 print:hidden">
          <div className="flex items-center gap-2.5">
            <Badge variant="navy" className="font-mono">
              {paper.subjectCode}
            </Badge>
            <h2
              id="paper-preview-title"
              className="font-display text-base font-bold text-[#111B35] sm:text-lg"
            >
              {paper.subjectName} — {paper.examDateLabel}
            </h2>
          </div>

          <div className="flex items-center gap-2">
            <Button
              type="button"
              variant="primary"
              size="sm"
              onClick={() => window.print()}
            >
              <Printer className="h-3.5 w-3.5" aria-hidden="true" />
              Print / Save PDF
            </Button>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close paper preview"
              className="rounded-lg p-1.5 text-[#64748B] transition-colors hover:bg-[#E2E8F0] hover:text-[#111B35]"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Printable Document Body */}
        <div className="overflow-y-auto p-6 sm:p-8 print:overflow-visible print:p-0">
          <div className="rounded-xl border border-[#E2E8F0] bg-white p-6">
            <div className="border-b border-[#E2E8F0] pb-4 text-center">
              <p className="font-mono text-xs font-semibold uppercase tracking-wider text-[#4F46E5]">
                RGPV End-Semester Examination Archive
              </p>
              <h3 className="mt-1 font-display text-xl font-bold text-[#111B35]">
                {paper.subjectCode}: {paper.subjectName}
              </h3>
              <div className="mt-3 flex flex-wrap items-center justify-center gap-4 text-xs text-[#475569]">
                <span className="inline-flex items-center gap-1">
                  <Calendar className="h-3.5 w-3.5 text-[#4F46E5]" aria-hidden="true" />
                  {paper.session} {paper.year}
                </span>
                <span className="inline-flex items-center gap-1">
                  <Clock className="h-3.5 w-3.5 text-[#4F46E5]" aria-hidden="true" />
                  Time: {paper.duration}
                </span>
                <span className="inline-flex items-center gap-1">
                  <FileText className="h-3.5 w-3.5 text-[#4F46E5]" aria-hidden="true" />
                  Max Marks: {paper.maxMarks}
                </span>
              </div>
            </div>

            <div className="mt-6 space-y-6">
              {paper.sections.map((section) => (
                <div key={section.name} className="space-y-3">
                  <div>
                    <h4 className="font-display text-sm font-bold text-[#111B35]">
                      {section.name}
                    </h4>
                    <p className="text-xs text-[#64748B]">{section.instructions}</p>
                  </div>

                  <div className="divide-y divide-[#F1F5F9] rounded-xl border border-[#E2E8F0]">
                    {section.questions.map((q) => (
                      <div
                        key={q.label}
                        className="flex flex-col gap-2 p-4 sm:flex-row sm:items-start sm:justify-between"
                      >
                        <div className="space-y-1">
                          <span className="font-mono text-xs font-bold text-[#4F46E5]">
                            {q.label}
                          </span>
                          <p className="text-sm leading-relaxed text-[#111B35]">
                            {q.text}
                          </p>
                        </div>
                        <span className="shrink-0 font-mono text-xs font-semibold text-[#64748B]">
                          [{q.marks} Marks]
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
