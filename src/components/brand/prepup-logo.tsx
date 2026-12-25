import { cn } from "@/lib/utils";
import { BRAND_IDENTITY } from "@/config/brand";

interface PrepUpLogoProps {
  variant?: "light" | "dark";
  showTagline?: boolean;
  iconOnly?: boolean;
  size?: "sm" | "md" | "lg";
  className?: string;
}

const SIZE_MAP = {
  sm: { box: "h-8 w-8 rounded-lg", svg: "h-4 w-4", text: "text-lg", tagline: "text-[10px]" },
  md: { box: "h-9 w-9 rounded-xl", svg: "h-5 w-5", text: "text-xl", tagline: "text-[11px]" },
  lg: { box: "h-11 w-11 rounded-xl", svg: "h-6 w-6", text: "text-2xl", tagline: "text-xs" },
} as const;

/**
 * Custom geometric PrepUp brand mark combining an academic page fold with an upward progression chevron.
 */
export function PrepUpLogo({
  variant = "light",
  showTagline = false,
  iconOnly = false,
  size = "md",
  className,
}: PrepUpLogoProps) {
  const styles = SIZE_MAP[size];
  const isDarkSurface = variant === "dark";

  return (
    <span className={cn("inline-flex items-center gap-2.5 select-none", className)}>
      <span
        className={cn(
          "relative inline-flex shrink-0 items-center justify-center shadow-sm",
          styles.box,
          isDarkSurface
            ? "bg-white/10 ring-1 ring-white/20"
            : "bg-gradient-to-br from-[#111B35] via-[#1B2A52] to-[#4F46E5]"
        )}
        aria-hidden="true"
      >
        <svg
          viewBox="0 0 24 24"
          fill="none"
          className={styles.svg}
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M5 6.5C5 5.11929 6.11929 4 7.5 4H14.5L19 8.5V17.5C19 18.8807 17.8807 20 16.5 20H7.5C6.11929 20 5 18.8807 5 17.5V6.5Z"
            stroke="white"
            strokeOpacity="0.35"
            strokeWidth="1.6"
          />
          <path
            d="M8.5 14.25L12 10.75L15.5 14.25"
            stroke="#A5B4FC"
            strokeWidth="2.1"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M12 16.75V11"
            stroke="white"
            strokeWidth="2.1"
            strokeLinecap="round"
          />
        </svg>
      </span>

      {!iconOnly && (
        <span className="flex flex-col leading-none">
          <span
            className={cn(
              "font-display font-bold tracking-tight",
              styles.text,
              isDarkSurface ? "text-white" : "text-[#111B35]"
            )}
          >
            Prep
            <span className={isDarkSurface ? "text-[#818CF8]" : "text-[#4F46E5]"}>
              Up
            </span>
          </span>
          {showTagline && (
            <span
              className={cn(
                "mt-0.5 font-medium tracking-wide",
                styles.tagline,
                isDarkSurface ? "text-slate-300" : "text-[#64748B]"
              )}
            >
              {BRAND_IDENTITY.tagline}
            </span>
          )}
        </span>
      )}
    </span>
  );
}
