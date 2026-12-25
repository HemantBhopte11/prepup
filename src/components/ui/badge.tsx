import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const badgeVariants = cva(
  "inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-xs font-semibold tracking-tight transition-colors",
  {
    variants: {
      variant: {
        default: "border-[#E2E8F0] bg-[#F1F5F9] text-[#475569]",
        navy: "border-[#111B35] bg-[#111B35] text-white",
        indigo: "border-[#C7D2FE] bg-[#EEF2FF] text-[#4338CA]",
        outline: "border-[#E2E8F0] bg-white text-[#111B35]",
        success: "border-emerald-200 bg-emerald-50 text-emerald-700",
        warning: "border-amber-200 bg-amber-50 text-amber-800",
        "priority-high": "border-rose-200 bg-rose-50 text-rose-700",
        "priority-medium": "border-amber-200 bg-amber-50 text-amber-700",
        "priority-standard": "border-slate-200 bg-slate-100 text-slate-700",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
);

export interface BadgeProps
  extends React.HTMLAttributes<HTMLSpanElement>,
    VariantProps<typeof badgeVariants> {}

export function Badge({ className, variant, ...props }: BadgeProps) {
  return (
    <span className={cn(badgeVariants({ variant }), className)} {...props} />
  );
}
