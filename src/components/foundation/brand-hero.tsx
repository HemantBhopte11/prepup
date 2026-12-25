import Link from "next/link";
import { ArrowDown, CheckCircle2, Layers, Sparkles } from "lucide-react";
import { PrepUpLogo } from "@/components/brand/prepup-logo";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Container } from "@/components/ui/container";
import { BRAND_IDENTITY } from "@/config/brand";

const PHASE_1_DELIVERABLES = [
  "Brand Identity & Logo Mark",
  "Project Structure & Next.js 16",
  "Typography & Color Tokens",
  "Header, Navigation & Footer",
  "Responsive Multi-Device Grid",
] as const;

export function BrandHero() {
  return (
    <section className="relative overflow-hidden border-b border-[#E2E8F0] bg-white bg-prepup-grid">
      {/* Subtle radial indigo ambiance */}
      <div
        className="pointer-events-none absolute -top-24 right-0 h-80 w-80 rounded-full bg-[#4F46E5]/10 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute bottom-0 left-0 h-64 w-64 rounded-full bg-[#111B35]/5 blur-3xl"
        aria-hidden="true"
      />

      <Container className="relative py-14 sm:py-20 lg:py-24">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Narrative */}
          <div className="space-y-6 lg:col-span-7">
            <div className="inline-flex flex-wrap items-center gap-2">
              <Badge variant="indigo" className="px-3 py-1">
                <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                Phase 1 · Brand Identity &amp; Foundation
              </Badge>
              <Badge variant="outline" className="px-3 py-1">
                Next.js + TypeScript + Tailwind
              </Badge>
            </div>

            <div className="space-y-4">
              <h1 className="font-display text-4xl font-extrabold tracking-tight text-[#111B35] sm:text-5xl lg:text-[3.25rem] lg:leading-[1.1]">
                {BRAND_IDENTITY.name} Design System{" "}
                <span className="text-[#4F46E5]">&amp; Visual Foundation</span>
              </h1>
              <p className="max-w-2xl text-base leading-relaxed text-[#475569] sm:text-lg">
                Built around the{" "}
                <span className="font-semibold text-[#111B35]">
                  &ldquo;{BRAND_IDENTITY.tagline}&rdquo;
                </span>{" "}
                brand language — pairing authoritative institutional navy,
                focused indigo interactions, and crisp card clarity for every
                student and admin workflow ahead.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <Button variant="primary" size="lg" asChild>
                <Link href="#tokens">
                  Explore Design Tokens
                  <ArrowDown className="h-4 w-4" aria-hidden="true" />
                </Link>
              </Button>
              <Button variant="outline" size="lg" asChild>
                <Link href="#components">
                  <Layers className="h-4 w-4 text-[#4F46E5]" aria-hidden="true" />
                  Inspect UI Components
                </Link>
              </Button>
            </div>

            {/* Phase 1 Checklist */}
            <ul className="grid gap-2.5 pt-2 sm:grid-cols-2">
              {PHASE_1_DELIVERABLES.map((item) => (
                <li
                  key={item}
                  className="flex items-center gap-2 text-sm font-medium text-[#111B35]"
                >
                  <CheckCircle2
                    className="h-4 w-4 shrink-0 text-emerald-600"
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Right Brand Lockup Specimen */}
          <div className="space-y-4 lg:col-span-5">
            {/* Light Surface Lockup */}
            <Card className="overflow-hidden border-[#E2E8F0]">
              <CardContent className="p-6 sm:p-7">
                <div className="flex items-center justify-between pb-5">
                  <span className="font-mono text-xs font-medium text-[#64748B]">
                    BRAND LOCKUP · LIGHT SURFACE
                  </span>
                  <Badge variant="default">#FFFFFF</Badge>
                </div>
                <div className="flex flex-col gap-5 rounded-xl border border-[#F1F5F9] bg-[#F8FAFC] p-5">
                  <PrepUpLogo variant="light" showTagline size="lg" />
                  <div className="flex items-center justify-between border-t border-[#E2E8F0] pt-4">
                    <div className="flex items-center gap-3">
                      <PrepUpLogo iconOnly size="sm" />
                      <PrepUpLogo iconOnly size="md" />
                      <PrepUpLogo iconOnly size="lg" />
                    </div>
                    <span className="font-mono text-xs text-[#64748B]">
                      Icon Scale System
                    </span>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Dark Navy Surface Lockup */}
            <Card className="overflow-hidden border-[#1E2B4D] bg-[#111B35] text-white">
              <CardContent className="p-6 sm:p-7">
                <div className="flex items-center justify-between pb-5">
                  <span className="font-mono text-xs font-medium text-slate-300">
                    BRAND LOCKUP · PRIMARY NAVY
                  </span>
                  <span className="rounded-full border border-white/15 bg-white/10 px-2.5 py-0.5 font-mono text-xs text-slate-200">
                    #111B35
                  </span>
                </div>
                <div className="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-white/10 bg-white/5 p-5">
                  <PrepUpLogo variant="dark" showTagline size="lg" />
                  <span className="rounded-lg bg-[#4F46E5] px-2.5 py-1 font-mono text-xs font-semibold text-white">
                    Accent #4F46E5
                  </span>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </Container>
    </section>
  );
}
