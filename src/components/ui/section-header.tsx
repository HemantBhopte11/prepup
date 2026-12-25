import { cn } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";

interface SectionHeaderProps {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  className?: string;
}

export function SectionHeader({
  eyebrow,
  title,
  description,
  align = "left",
  className,
}: SectionHeaderProps) {
  const isCenter = align === "center";

  return (
    <div
      className={cn(
        "space-y-3",
        isCenter ? "mx-auto max-w-2xl text-center" : "max-w-2xl",
        className
      )}
    >
      {eyebrow && (
        <Badge variant="indigo" className="px-3 py-1">
          {eyebrow}
        </Badge>
      )}
      <h2 className="font-display text-2xl font-bold tracking-tight text-[#111B35] sm:text-3xl">
        {title}
      </h2>
      {description && (
        <p className="text-base leading-relaxed text-[#475569]">
          {description}
        </p>
      )}
    </div>
  );
}
