import { BookOpen, Flame, TrendingUp } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import type { PriorityLevel } from "@/types/academic";

const PRIORITY_META = {
  high: {
    label: "High Priority",
    variant: "priority-high" as const,
    icon: Flame,
  },
  medium: {
    label: "Medium Priority",
    variant: "priority-medium" as const,
    icon: TrendingUp,
  },
  standard: {
    label: "Core Concept",
    variant: "priority-standard" as const,
    icon: BookOpen,
  },
} as const;

export function PriorityBadge({ priority }: { priority: PriorityLevel }) {
  const meta = PRIORITY_META[priority];
  const Icon = meta.icon;

  return (
    <Badge variant={meta.variant} className="shrink-0 whitespace-nowrap">
      <Icon className="h-3 w-3" aria-hidden="true" />
      {meta.label}
    </Badge>
  );
}
