"use client";

import { Download } from "lucide-react";
import { Button } from "@/components/ui/button";

export function PrintAnswerButton() {
  return (
    <Button
      type="button"
      variant="primary"
      size="sm"
      onClick={() => window.print()}
      className="print:hidden"
    >
      <Download className="h-3.5 w-3.5" aria-hidden="true" />
      Download Answer PDF
    </Button>
  );
}
