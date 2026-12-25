"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  Bookmark,
  Clock,
  Download,
  LayoutDashboard,
  LogOut,
  NotebookPen,
  Search,
  Settings,
  Sparkles,
} from "lucide-react";
import { SiteShell } from "@/components/layout/site-shell";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Container } from "@/components/ui/container";
import { BRANCHES, UNIVERSITIES } from "@/data/catalog";
import {
  signInDemoStudent,
  signOutStudent,
  useStudentState,
} from "@/lib/student-store";
import { cn } from "@/lib/utils";

const STUDENT_NAV = [
  { label: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
  { label: "My Bookmarks", href: "/dashboard/bookmarks", icon: Bookmark },
  { label: "My Notes", href: "/dashboard/notes", icon: NotebookPen },
  { label: "Recently Viewed", href: "/dashboard/history", icon: Clock },
  { label: "Downloaded PDFs", href: "/dashboard/downloads", icon: Download },
  { label: "Profile & Settings", href: "/dashboard/settings", icon: Settings },
  { label: "Global Search", href: "/search", icon: Search },
] as const;

export function StudentPortalShell({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const router = useRouter();
  const student = useStudentState();

  const university = UNIVERSITIES.find(
    (u) => u.id === student.profile.universityId
  );
  const branch = BRANCHES.find((b) => b.id === student.profile.branchId);

  return (
    <SiteShell showAnnouncement={false}>
      <div className="border-b border-[#E2E8F0] bg-white py-4">
        <Container className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2.5">
            <Badge variant="navy">Student Workspace</Badge>
            <span className="text-xs font-medium text-[#475569] sm:text-sm">
              {university?.shortName ?? "RGPV"} · {branch?.shortName ?? "CSE"} ·
              Semester {student.profile.semester}
            </span>
          </div>

          <div className="flex items-center gap-2">
            {student.signedIn ? (
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={() => {
                  signOutStudent();
                  router.push("/login");
                }}
              >
                <LogOut className="h-3.5 w-3.5" aria-hidden="true" />
                Log out
              </Button>
            ) : (
              <Button
                type="button"
                variant="primary"
                size="sm"
                onClick={() => signInDemoStudent()}
              >
                <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                Sign In Demo Student
              </Button>
            )}
          </div>
        </Container>
      </div>

      <Container className="py-8 sm:py-10">
        {!student.signedIn && (
          <Card className="mb-6 border-[#C7D2FE] bg-[#EEF2FF]/65">
            <CardContent className="flex flex-col items-start justify-between gap-4 p-4 sm:flex-row sm:items-center">
              <div className="space-y-0.5 text-sm">
                <p className="font-display font-bold text-[#111B35]">
                  Previewing Student Workspace as Guest
                </p>
                <p className="text-xs text-[#475569] sm:text-sm">
                  Sign in with your account or launch the 1-click demo student
                  profile to persist bookmarks, notes, and study progress.
                </p>
              </div>
              <div className="flex shrink-0 flex-wrap gap-2">
                <Button variant="outline" size="sm" asChild>
                  <Link href="/login">Log in</Link>
                </Button>
                <Button
                  type="button"
                  variant="primary"
                  size="sm"
                  onClick={() => signInDemoStudent()}
                >
                  Activate Demo Session
                </Button>
              </div>
            </CardContent>
          </Card>
        )}

        <div className="grid gap-8 lg:grid-cols-12">
          {/* Sidebar Navigation (Desktop) + Horizontal Nav (Mobile/Tablet) */}
          <aside className="lg:col-span-3">
            <nav
              aria-label="Student portal navigation"
              className="flex gap-1.5 overflow-x-auto pb-2 lg:flex-col lg:overflow-visible lg:pb-0"
            >
              {STUDENT_NAV.map((item) => {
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

          {/* Active Workspace Content */}
          <div className="min-w-0 lg:col-span-9">{children}</div>
        </div>
      </Container>
    </SiteShell>
  );
}
