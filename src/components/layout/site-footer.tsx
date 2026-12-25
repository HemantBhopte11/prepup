import Link from "next/link";
import { BookOpenCheck, ShieldCheck } from "lucide-react";
import { PrepUpLogo } from "@/components/brand/prepup-logo";
import { Container } from "@/components/ui/container";
import { BRAND_IDENTITY } from "@/config/brand";
import { FOOTER_COLUMNS } from "@/config/navigation";

export function SiteFooter() {
  return (
    <footer className="relative border-t border-[#1E2B4D] bg-[#111B35] text-slate-300 print:hidden">
      {/* Subtle top indigo highlight line */}
      <div
        className="h-1 w-full bg-gradient-to-r from-[#4F46E5] via-[#818CF8] to-[#111B35]"
        aria-hidden="true"
      />

      <Container className="py-14 lg:py-16">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-8">
          {/* Brand Summary */}
          <div className="space-y-5 lg:col-span-3">
            <PrepUpLogo variant="dark" showTagline size="lg" />
            <p className="max-w-sm text-sm leading-relaxed text-slate-300/90">
              {BRAND_IDENTITY.description}
            </p>
            <div className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-3.5 py-2 text-xs font-medium text-slate-200">
              <BookOpenCheck className="h-4 w-4 text-[#818CF8]" aria-hidden="true" />
              <span>Initial Curriculum Focus: RGPV Bhopal</span>
            </div>
          </div>

          {/* Link Columns */}
          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:col-span-9 lg:grid-cols-5">
            {FOOTER_COLUMNS.map((column) => (
              <div key={column.heading} className="space-y-3.5">
                <h3 className="font-display text-xs font-semibold uppercase tracking-wider text-white">
                  {column.heading}
                </h3>
                <ul className="space-y-2.5">
                  {column.links.map((link) => (
                    <li key={link.label}>
                      <Link
                        href={link.href}
                        className="text-sm text-slate-300/85 transition-colors hover:text-white focus-visible:outline-none focus-visible:underline"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-12 flex flex-col gap-4 border-t border-white/10 pt-8 text-xs text-slate-400 md:flex-row md:items-center md:justify-between">
          <p>
            &copy; 2026 {BRAND_IDENTITY.name}. {BRAND_IDENTITY.tagline}
          </p>
          <p className="inline-flex items-center gap-2 text-slate-400">
            <ShieldCheck className="h-4 w-4 shrink-0 text-[#818CF8]" aria-hidden="true" />
            <span>
              Frequency counts represent historical appearances across indexed past papers, not next-exam predictions.
            </span>
          </p>
        </div>
      </Container>
    </footer>
  );
}
