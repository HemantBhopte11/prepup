import {
  CheckCircle2,
  FolderTree,
  Monitor,
  Smartphone,
  Tablet,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Container } from "@/components/ui/container";
import { SectionHeader } from "@/components/ui/section-header";

const FOLDER_STRUCTURE = [
  { path: "src/app/", purpose: "App Router pages, layouts, and global styles" },
  { path: "src/components/ui/", purpose: "Reusable shadcn-compatible primitives (Button, Card, Badge, Input)" },
  { path: "src/components/brand/", purpose: "PrepUp SVG logo lockups and brand marks" },
  { path: "src/components/layout/", purpose: "Announcement bar, sticky header, mobile drawer, SaaS footer" },
  { path: "src/components/foundation/", purpose: "Phase 1 design system & token preview modules" },
  { path: "src/config/", purpose: "Centralized brand tokens and navigation definitions" },
  { path: "src/types/", purpose: "Shared TypeScript interfaces for academic entities" },
  { path: "src/lib/", purpose: "Shared utilities (`cn` class-name helper)" },
] as const;

const RESPONSIVE_TARGETS = [
  {
    device: "Mobile",
    range: "320px – 639px",
    icon: Smartphone,
    notes: "Single-column fluid cards, accessible slide-down drawer menu, and full-width touch targets.",
  },
  {
    device: "Tablet",
    range: "640px – 1023px",
    icon: Tablet,
    notes: "Two-column token & card grids, inline auth actions in header, balanced reading widths.",
  },
  {
    device: "Desktop",
    range: "1024px+",
    icon: Monitor,
    notes: "Full 12-column SaaS layout inside max-w-7xl container, multi-column footer, sticky header.",
  },
] as const;

const ROADMAP_PHASES = [
  { phase: "Phase 1", title: "Brand Identity & Foundation", status: "Completed" },
  { phase: "Phase 2", title: "Public Website Pages (Homepage → PYQ Archive)", status: "Up Next" },
  { phase: "Phase 3", title: "Student Account & Dashboard", status: "Planned" },
  { phase: "Phase 4", title: "Admin Panel & Verification Workflow", status: "Planned" },
  { phase: "Phase 5–7", title: "AI Intelligence, Supabase & Launch", status: "Planned" },
] as const;

export function ArchitectureSection() {
  return (
    <section id="architecture" className="scroll-mt-20 py-16 sm:py-20">
      <Container className="space-y-12">
        <SectionHeader
          eyebrow="Step 2 & 5 · Architecture & Responsiveness"
          title="Scalable Folder Structure & Multi-Device Layout"
          description="Organized cleanly so Phases 2 through 7 plug directly into shared layouts, types, and UI components without refactoring."
        />

        <div className="grid gap-6 lg:grid-cols-12">
          {/* Folder Tree */}
          <Card className="lg:col-span-6">
            <CardHeader className="border-b border-[#F1F5F9]">
              <CardTitle className="flex items-center gap-2 text-base">
                <FolderTree className="h-4 w-4 text-[#4F46E5]" aria-hidden="true" />
                Project Folder Architecture
              </CardTitle>
            </CardHeader>
            <CardContent className="divide-y divide-[#F1F5F9] pt-2">
              {FOLDER_STRUCTURE.map((entry) => (
                <div
                  key={entry.path}
                  className="flex flex-col gap-1 py-3 sm:flex-row sm:items-center sm:justify-between sm:gap-4"
                >
                  <code className="shrink-0 font-mono text-xs font-semibold text-[#4F46E5]">
                    {entry.path}
                  </code>
                  <span className="text-xs text-[#475569] sm:text-right">
                    {entry.purpose}
                  </span>
                </div>
              ))}
            </CardContent>
          </Card>

          {/* Responsive Breakpoints + Roadmap Status */}
          <div className="space-y-6 lg:col-span-6">
            <Card>
              <CardHeader className="border-b border-[#F1F5F9]">
                <CardTitle className="text-base">
                  Responsive Layout Breakpoints
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3 pt-4">
                {RESPONSIVE_TARGETS.map((target) => {
                  const Icon = target.icon;
                  return (
                    <div
                      key={target.device}
                      className="flex items-start gap-3 rounded-xl border border-[#F1F5F9] bg-[#F8FAFC] p-3.5"
                    >
                      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#EEF2FF] text-[#4F46E5]">
                        <Icon className="h-4 w-4" aria-hidden="true" />
                      </div>
                      <div className="space-y-0.5">
                        <div className="flex items-center gap-2">
                          <span className="font-display text-sm font-bold text-[#111B35]">
                            {target.device}
                          </span>
                          <code className="font-mono text-[11px] text-[#64748B]">
                            {target.range}
                          </code>
                        </div>
                        <p className="text-xs leading-relaxed text-[#475569]">
                          {target.notes}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </CardContent>
            </Card>

            <Card id="auth-preview" className="scroll-mt-24">
              <CardHeader className="border-b border-[#F1F5F9]">
                <CardTitle className="text-base">
                  PrepUp Build Sequence
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-2.5 pt-4">
                {ROADMAP_PHASES.map((item) => (
                  <div
                    key={item.phase}
                    className="flex items-center justify-between gap-3 rounded-xl border border-[#F1F5F9] px-3.5 py-2.5"
                  >
                    <div className="flex min-w-0 items-center gap-2.5">
                      {item.status === "Completed" ? (
                        <CheckCircle2
                          className="h-4 w-4 shrink-0 text-emerald-600"
                          aria-hidden="true"
                        />
                      ) : (
                        <span
                          className="h-2.5 w-2.5 shrink-0 rounded-full bg-[#CBD5E1]"
                          aria-hidden="true"
                        />
                      )}
                      <div className="min-w-0">
                        <span className="font-mono text-xs font-semibold text-[#4F46E5]">
                          {item.phase}
                        </span>{" "}
                        <span className="text-xs font-medium text-[#111B35] sm:text-sm">
                          {item.title}
                        </span>
                      </div>
                    </div>
                    <Badge
                      className="shrink-0 whitespace-nowrap"
                      variant={
                        item.status === "Completed"
                          ? "success"
                          : item.status === "Up Next"
                            ? "indigo"
                            : "default"
                      }
                    >
                      {item.status}
                    </Badge>
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>
        </div>
      </Container>
    </section>
  );
}
