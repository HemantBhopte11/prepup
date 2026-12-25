"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { Container } from "@/components/ui/container";
import { SectionHeader } from "@/components/ui/section-header";
import { cn } from "@/lib/utils";

const FAQS = [
  {
    q: "How does PrepUp calculate question frequency?",
    a: "PrepUp counts how many indexed previous-year papers contain a given master question or its semantic variations. For instance, if a question appeared in 4 out of 5 indexed papers, it is shown as 4/5 papers (80% historical frequency) — an objective historical count, never a next-exam probability claim.",
  },
  {
    q: "Which universities are available right now?",
    a: "We are launching with RGPV (Rajiv Gandhi Proudyogiki Vishwavidyalaya, Bhopal) covering Computer Science, IT, and core engineering subjects, while progressively onboarding DAVV, AKTU, and VTU.",
  },
  {
    q: "Do I need an account to browse questions, answers, and PYQs?",
    a: "No. All public university explorers, subject dashboards, chapter question banks, exam-ready answers, and PYQ paper previews are open for visitors without logging in. Student accounts with cloud bookmarks and progress tracking arrive in Phase 3.",
  },
  {
    q: "Can I download answers or previous-year papers as PDF?",
    a: "Yes. Every Question & Answer page and every PYQ Paper Preview includes a print-optimized PDF export button that formats clean white-background pages without headers or navigation clutter.",
  },
] as const;

export function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section
      id="faq"
      className="scroll-mt-20 border-t border-[#E2E8F0] bg-white py-16 sm:py-20"
    >
      <Container size="narrow" className="space-y-10">
        <SectionHeader
          eyebrow="FAQ"
          title="Frequently Asked Questions"
          description="Clear answers on PrepUp's frequency metrics, university coverage, and PDF exports."
          align="center"
        />

        <div className="divide-y divide-[#E2E8F0] rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC]">
          {FAQS.map((item, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div key={item.q} className="bg-white first:rounded-t-2xl last:rounded-b-2xl">
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                  aria-expanded={isOpen}
                  className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left transition-colors hover:bg-[#F8FAFC] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#4F46E5]"
                >
                  <span className="font-display text-sm font-bold text-[#111B35] sm:text-base">
                    {item.q}
                  </span>
                  <ChevronDown
                    className={cn(
                      "h-4 w-4 shrink-0 text-[#4F46E5] transition-transform duration-200",
                      isOpen && "rotate-180"
                    )}
                    aria-hidden="true"
                  />
                </button>
                {isOpen && (
                  <div className="px-6 pb-5 text-sm leading-relaxed text-[#475569]">
                    {item.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
