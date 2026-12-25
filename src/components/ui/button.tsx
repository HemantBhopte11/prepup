import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-xl text-sm font-semibold transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4F46E5] focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 cursor-pointer [&_svg]:pointer-events-none [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        primary:
          "bg-[#4F46E5] text-white shadow-sm hover:bg-[#4338CA] active:translate-y-px",
        navy:
          "bg-[#111B35] text-white shadow-sm hover:bg-[#1A284D] active:translate-y-px",
        secondary:
          "bg-[#EEF2FF] text-[#4338CA] hover:bg-[#E0E7FF]",
        outline:
          "border border-[#E2E8F0] bg-white text-[#111B35] shadow-2xs hover:border-[#CBD5E1] hover:bg-[#F8FAFC]",
        ghost:
          "text-[#475569] hover:bg-[#F1F5F9] hover:text-[#111B35]",
        inverted:
          "bg-white text-[#111B35] shadow-sm hover:bg-slate-100",
      },
      size: {
        sm: "h-9 px-3.5 text-xs rounded-lg",
        md: "h-10 px-4.5 py-2",
        lg: "h-12 px-6 text-base",
        icon: "h-10 w-10",
      },
    },
    defaultVariants: {
      variant: "primary",
      size: "md",
    },
  }
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "button";
    return (
      <Comp
        className={cn(buttonVariants({ variant, size, className }))}
        ref={ref}
        {...props}
      />
    );
  }
);
Button.displayName = "Button";

export { Button, buttonVariants };
