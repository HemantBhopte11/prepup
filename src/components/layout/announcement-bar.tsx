"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, Sparkles, X } from "lucide-react";
import { ANNOUNCEMENT_CONFIG } from "@/config/navigation";
import { Container } from "@/components/ui/container";

export function AnnouncementBar() {
  const [dismissed, setDismissed] = useState(false);

  if (dismissed) {
    return null;
  }

  return (
    <div className="relative border-b border-white/10 bg-[#111B35] text-white print:hidden">
      <Container className="flex items-center justify-between gap-3 py-2 text-xs sm:text-sm">
        <div className="flex min-w-0 flex-1 items-center justify-center gap-2.5 text-center sm:text-left">
          <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-[#4F46E5] px-2.5 py-0.5 text-[11px] font-semibold tracking-wide text-white">
            <Sparkles className="h-3 w-3" aria-hidden="true" />
            {ANNOUNCEMENT_CONFIG.badge}
          </span>
          <p className="truncate font-medium text-slate-200">
            {ANNOUNCEMENT_CONFIG.message}
          </p>
          <Link
            href={ANNOUNCEMENT_CONFIG.ctaHref}
            className="hidden shrink-0 items-center gap-1 font-semibold text-[#A5B4FC] transition-colors hover:text-white sm:inline-flex"
          >
            {ANNOUNCEMENT_CONFIG.ctaLabel}
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </div>

        <button
          type="button"
          onClick={() => setDismissed(true)}
          aria-label="Dismiss announcement"
          className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-md text-slate-400 transition-colors hover:bg-white/10 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#818CF8]"
        >
          <X className="h-3.5 w-3.5" />
        </button>
      </Container>
    </div>
  );
}
