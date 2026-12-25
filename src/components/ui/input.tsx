import * as React from "react";
import { cn } from "@/lib/utils";

export interface InputProps
  extends React.InputHTMLAttributes<HTMLInputElement> {
  leadingIcon?: React.ReactNode;
}

export const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ className, type = "text", leadingIcon, ...props }, ref) => {
    return (
      <div className="relative flex items-center w-full">
        {leadingIcon && (
          <span
            className="pointer-events-none absolute left-3.5 flex items-center text-[#64748B]"
            aria-hidden="true"
          >
            {leadingIcon}
          </span>
        )}
        <input
          type={type}
          className={cn(
            "flex h-11 w-full rounded-xl border border-[#E2E8F0] bg-white px-3.5 py-2 text-sm text-[#111B35] placeholder:text-[#94A3B8] shadow-2xs transition-colors focus-visible:border-[#4F46E5] focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-[#4F46E5]/15 disabled:cursor-not-allowed disabled:bg-[#F8FAFC] disabled:opacity-60",
            leadingIcon && "pl-10",
            className
          )}
          ref={ref}
          {...props}
        />
      </div>
    );
  }
);
Input.displayName = "Input";
