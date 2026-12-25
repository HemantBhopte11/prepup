import { FileText } from "lucide-react";
import { formatHistoricalFrequency } from "@/data/catalog";
import { cn } from "@/lib/utils";

interface FrequencyPillProps {
  appearedInPapers: number;
  totalAvailablePapers: number;
  compact?: boolean;
  className?: string;
}

export function FrequencyPill({
  appearedInPapers,
  totalAvailablePapers,
  compact = false,
  className,
}: FrequencyPillProps) {
  const { label } = formatHistoricalFrequency(
    appearedInPapers,
    totalAvailablePapers
  );

  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-lg border border-[#E0E7FF] bg-[#EEF2FF]/75 px-2.5 py-1 font-mono text-xs font-semibold text-[#3730A3]",
        compact && "px-2 py-0.5 text-[11px]",
        className
      )}
    >
      <FileText className="h-3.5 w-3.5 shrink-0 text-[#4F46E5]" aria-hidden="true" />
      <span>{label}</span>
    </span>
  );
}
