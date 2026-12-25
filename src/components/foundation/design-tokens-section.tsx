"use client";

import { useState } from "react";
import { ArrowRight, Check, Copy, Type } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Container } from "@/components/ui/container";
import { SectionHeader } from "@/components/ui/section-header";
import {
  ANSWER_WORKFLOW_STEPS,
  BRAND_COLOR_TOKENS,
  SEMANTIC_STATUS_TOKENS,
} from "@/config/brand";

export function DesignTokensSection() {
  const [copiedHex, setCopiedHex] = useState<string | null>(null);

  async function handleCopyHex(hex: string) {
    try {
      await navigator.clipboard.writeText(hex);
      setCopiedHex(hex);
      window.setTimeout(() => {
        setCopiedHex((prev) => (prev === hex ? null : prev));
      }, 1800);
    } catch {
      setCopiedHex(null);
    }
  }

  return (
    <section id="tokens" className="scroll-mt-20 py-16 sm:py-20">
      <Container className="space-y-12">
        <SectionHeader
          eyebrow="Step 1 & 3 · Color & Typography System"
          title="Foundational Tokens & Visual Hierarchy"
          description="Every surface, button, badge, and exam card draws from a disciplined palette built for long study sessions and fast visual scanning."
        />

        {/* Color Swatches */}
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {BRAND_COLOR_TOKENS.map((item) => {
            const isCopied = copiedHex === item.hex;
            return (
              <Card key={item.name} interactive className="overflow-hidden">
                <button
                  type="button"
                  onClick={() => handleCopyHex(item.hex)}
                  aria-label={`Copy ${item.name} hex value ${item.hex}`}
                  className="group relative flex h-24 w-full items-end justify-between border-b border-[#E2E8F0] p-4 text-left transition-opacity focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#4F46E5]"
                  style={{ backgroundColor: item.hex }}
                >
                  <span
                    className={
                      item.onColor === "light"
                        ? "font-mono text-xs font-semibold text-white"
                        : "font-mono text-xs font-semibold text-[#111B35]"
                    }
                  >
                    {item.hex}
                  </span>
                  <span
                    className={
                      item.onColor === "light"
                        ? "inline-flex items-center gap-1 rounded-md bg-white/15 px-2 py-1 text-[11px] font-medium text-white backdrop-blur-xs"
                        : "inline-flex items-center gap-1 rounded-md bg-[#111B35]/10 px-2 py-1 text-[11px] font-medium text-[#111B35]"
                    }
                  >
                    {isCopied ? (
                      <>
                        <Check className="h-3 w-3" aria-hidden="true" />
                        Copied
                      </>
                    ) : (
                      <>
                        <Copy className="h-3 w-3" aria-hidden="true" />
                        Copy
                      </>
                    )}
                  </span>
                </button>
                <div className="space-y-1.5 p-4">
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="font-display text-sm font-bold text-[#111B35]">
                      {item.name}
                    </h3>
                    <code className="font-mono text-[11px] text-[#64748B]">
                      {item.token}
                    </code>
                  </div>
                  <p className="text-xs leading-relaxed text-[#475569]">
                    {item.role}
                  </p>
                </div>
              </Card>
            );
          })}
        </div>

        {/* Typography & Semantic Statuses */}
        <div className="grid gap-6 lg:grid-cols-12">
          {/* Typography Specimen */}
          <Card className="lg:col-span-7">
            <CardHeader className="border-b border-[#F1F5F9]">
              <div className="flex flex-wrap items-center justify-between gap-2.5">
                <CardTitle className="flex items-center gap-2 text-base">
                  <Type className="h-4 w-4 text-[#4F46E5]" aria-hidden="true" />
                  Typography Scale
                </CardTitle>
                <Badge variant="indigo">Plus Jakarta Sans + Inter + Mono</Badge>
              </div>
            </CardHeader>
            <CardContent className="divide-y divide-[#F1F5F9] pt-2">
              <div className="flex flex-col gap-1 py-4 sm:flex-row sm:items-baseline sm:justify-between">
                <p className="font-display text-2xl font-extrabold tracking-tight text-[#111B35] sm:text-3xl">
                  Prepare Smarter. Score Higher.
                </p>
                <span className="font-mono text-xs text-[#64748B]">
                  Display H1 · Jakarta 800
                </span>
              </div>

              <div className="flex flex-col gap-1 py-4 sm:flex-row sm:items-baseline sm:justify-between">
                <p className="font-display text-xl font-bold tracking-tight text-[#111B35]">
                  Data Structures &amp; Algorithms
                </p>
                <span className="font-mono text-xs text-[#64748B]">
                  Section H2 · Jakarta 700
                </span>
              </div>

              <div className="flex flex-col gap-1 py-4 sm:flex-row sm:items-baseline sm:justify-between">
                <p className="text-base leading-relaxed text-[#475569]">
                  Structured exam-ready answers grouped by historical paper appearances.
                </p>
                <span className="shrink-0 font-mono text-xs text-[#64748B]">
                  Body · Inter 400
                </span>
              </div>

              <div className="flex flex-col gap-2 py-4 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex flex-wrap items-center gap-2">
                  <code className="rounded-md bg-[#F1F5F9] px-2 py-1 font-mono text-xs font-semibold text-[#111B35]">
                    CS-303
                  </code>
                  <code className="rounded-md bg-[#EEF2FF] px-2 py-1 font-mono text-xs font-semibold text-[#4338CA]">
                    4/5 papers · 80% historical frequency
                  </code>
                </div>
                <span className="font-mono text-xs text-[#64748B]">
                  Academic Codes · JetBrains Mono
                </span>
              </div>
            </CardContent>
          </Card>

          {/* Semantic Badges & Answer Workflow */}
          <Card className="lg:col-span-5">
            <CardHeader className="border-b border-[#F1F5F9]">
              <CardTitle className="text-base">
                Semantic Priorities &amp; Answer States
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6 pt-5">
              <div className="space-y-3">
                <p className="text-xs font-semibold uppercase tracking-wider text-[#64748B]">
                  Badge Tokens
                </p>
                <div className="grid gap-2.5">
                  {SEMANTIC_STATUS_TOKENS.map((item) => (
                    <div
                      key={item.label}
                      className="flex items-center justify-between gap-3 rounded-xl border border-[#F1F5F9] bg-[#F8FAFC] px-3 py-2"
                    >
                      <Badge variant={item.variant}>{item.label}</Badge>
                      <span className="text-right text-xs text-[#475569]">
                        {item.note}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="space-y-2.5 border-t border-[#F1F5F9] pt-4">
                <p className="text-xs font-semibold uppercase tracking-wider text-[#64748B]">
                  Answer Verification Lifecycle (Phase 4 Ready)
                </p>
                <div className="flex flex-wrap items-center gap-1.5">
                  {ANSWER_WORKFLOW_STEPS.map((step, index) => (
                    <span key={step} className="inline-flex items-center gap-1.5">
                      <span className="rounded-lg border border-[#E2E8F0] bg-white px-2.5 py-1 text-xs font-medium text-[#111B35]">
                        {step}
                      </span>
                      {index < ANSWER_WORKFLOW_STEPS.length - 1 && (
                        <ArrowRight
                          className="h-3 w-3 text-[#94A3B8]"
                          aria-hidden="true"
                        />
                      )}
                    </span>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </Container>
    </section>
  );
}
