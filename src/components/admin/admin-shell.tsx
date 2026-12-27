"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  CheckSquare,
  FileUp,
  FolderKanban,
  GitMerge,
  Globe,
  GraduationCap,
  LayoutDashboard,
  RotateCcw,
  ServerCog,
  ShieldCheck,
} from "lucide-react";
import { PrepUpLogo } from "@/components/brand/prepup-logo";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { resetAdminDemoState } from "@/lib/admin-store";
import { cn } from "@/lib/utils";

const ADMIN_NAV = [
  { label: "Overview", href: "/admin", icon: LayoutDashboard },
  { label: "Academic CRUD", href: "/admin/academics", icon: FolderKanban },
  { label: "Paper Upload & OCR", href: "/admin/papers", icon: FileUp },
  { label: "AI Grouping & Review", href: "/admin/grouping", icon: GitMerge },
  { label: "Answer Workflow", href: "/admin/answers", icon: CheckSquare },
  { label: "System & APIs", href: "/admin/system", icon: ServerCog },
] as const;

export function AdminShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  return (
    <div className="min-h-screen flex flex-col bg-[#F8FAFC]">
      {/* Admin Top Bar */}
      <header className="sticky top-0 z-40 border-b border-[#1E2B4D] bg-[#111B35] text-white">
        <Container className="flex h-16 items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <Link href="/admin" aria-label="PrepUp Admin Home">
              <PrepUpLogo variant="dark" size="sm" />
            </Link>
            <Badge
              variant="indigo"
              className="hidden border-white/15 bg-white/10 text-[#A5B4FC] sm:inline-flex"
            >
              <ShieldCheck className="h-3 w-3" aria-hidden="true" />
              Admin Console
            </Badge>
          </div>

          <div className="flex items-center gap-2">
            <Button
              type="button"
              variant="ghost"
              size="sm"
              onClick={() => resetAdminDemoState()}
              className="text-slate-300 hover:bg-white/10 hover:text-white"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              <span className="hidden sm:inline">Reset Demo Data</span>
            </Button>

            <Button
              variant="ghost"
              size="sm"
              asChild
              className="text-slate-200 hover:bg-white/10 hover:text-white"
            >
              <Link href="/dashboard">
                <GraduationCap className="h-3.5 w-3.5" aria-hidden="true" />
                <span className="hidden sm:inline">Student</span>
              </Link>
            </Button>

            <Button variant="primary" size="sm" asChild>
              <Link href="/">
                <Globe className="h-3.5 w-3.5" aria-hidden="true" />
                <span className="hidden sm:inline">Public Site</span>
              </Link>
            </Button>
          </div>
        </Container>
      </header>

      {/* Main Console Layout */}
      <Container className="flex-1 py-8">
        <div className="grid gap-8 lg:grid-cols-12">
          {/* Admin Sidebar */}
          <aside className="lg:col-span-3">
            <nav
              aria-label="Admin navigation"
              className="flex gap-1.5 overflow-x-auto pb-2 lg:flex-col lg:overflow-visible lg:pb-0"
            >
              {ADMIN_NAV.map((item) => {
                const Icon = item.icon;
                const active = pathname === item.href;
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={cn(
                      "inline-flex shrink-0 items-center gap-2.5 rounded-xl border px-3.5 py-2.5 text-sm font-medium transition-colors",
                      active
                        ? "border-[#C7D2FE] bg-[#EEF2FF] font-semibold text-[#4338CA]"
                        : "border-transparent bg-white text-[#475569] hover:border-[#E2E8F0] hover:text-[#111B35] lg:bg-transparent"
                    )}
                  >
                    <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span className="whitespace-nowrap">{item.label}</span>
                  </Link>
                );
              })}
            </nav>
          </aside>

          {/* Content */}
          <main id="main-content" className="min-w-0 lg:col-span-9">
            {children}
          </main>
        </div>
      </Container>
    </div>
  );
}
