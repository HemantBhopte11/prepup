"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  ArrowRight,
  LayoutDashboard,
  LogOut,
  Menu,
  Search,
  UserCircle2,
  X,
} from "lucide-react";
import { PrepUpLogo } from "@/components/brand/prepup-logo";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { PRIMARY_NAV_ITEMS } from "@/config/navigation";
import { signOutStudent, useStudentState } from "@/lib/student-store";
import { cn } from "@/lib/utils";

export function SiteHeader() {
  const pathname = usePathname();
  const router = useRouter();
  const student = useStudentState();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    if (!mobileMenuOpen) return;

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setMobileMenuOpen(false);
      }
    }

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [mobileMenuOpen]);

  function isActivePath(href: string): boolean {
    if (href === "/") return pathname === "/";
    if (href.startsWith("/subjects") && pathname.startsWith("/subjects")) return true;
    return pathname === href || pathname.startsWith(`${href}/`);
  }

  function handleLogout() {
    signOutStudent();
    setMobileMenuOpen(false);
    if (pathname.startsWith("/dashboard")) {
      router.push("/login");
    }
  }

  return (
    <header className="sticky top-0 z-40 border-b border-[#E2E8F0] bg-white/92 backdrop-blur-md print:hidden">
      <Container className="flex h-16 items-center justify-between gap-4">
        {/* Brand */}
        <Link
          href="/"
          className="rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4F46E5] focus-visible:ring-offset-2"
          aria-label="PrepUp Home"
        >
          <PrepUpLogo size="md" />
        </Link>

        {/* Desktop navigation */}
        <nav aria-label="Main navigation" className="hidden items-center gap-1 lg:flex">
          {PRIMARY_NAV_ITEMS.map((item) => {
            const active = isActivePath(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "inline-flex items-center gap-1.5 rounded-lg px-3 py-2 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4F46E5]",
                  active
                    ? "bg-[#EEF2FF] font-semibold text-[#4338CA]"
                    : "text-[#475569] hover:bg-[#F1F5F9] hover:text-[#111B35]"
                )}
              >
                <span>{item.label}</span>
                {item.badge && (
                  <span className="rounded-full bg-[#EEF2FF] px-1.5 py-0.5 text-[10px] font-semibold text-[#4F46E5]">
                    {item.badge}
                  </span>
                )}
              </Link>
            );
          })}
        </nav>

        {/* Right actions */}
        <div className="flex items-center gap-2">
          <Link
            href="/search"
            aria-label="Search subjects and questions"
            className={cn(
              "inline-flex h-9 w-9 items-center justify-center rounded-xl border border-[#E2E8F0] bg-white text-[#475569] transition-colors hover:bg-[#F8FAFC] hover:text-[#111B35]",
              pathname === "/search" && "border-[#C7D2FE] bg-[#EEF2FF] text-[#4338CA]"
            )}
          >
            <Search className="h-4 w-4" aria-hidden="true" />
          </Link>

          <div className="hidden items-center gap-2 sm:flex">
            {student.signedIn ? (
              <>
                <Button
                  variant={pathname.startsWith("/dashboard") ? "secondary" : "primary"}
                  size="sm"
                  asChild
                >
                  <Link href="/dashboard">
                    <LayoutDashboard className="h-3.5 w-3.5" aria-hidden="true" />
                    Dashboard
                  </Link>
                </Button>
                <Link
                  href="/dashboard/settings"
                  className="inline-flex items-center gap-1.5 rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] px-2.5 py-1.5 text-xs font-semibold text-[#111B35] hover:bg-[#F1F5F9]"
                >
                  <UserCircle2 className="h-3.5 w-3.5 text-[#4F46E5]" aria-hidden="true" />
                  <span className="max-w-24 truncate">{student.profile.name}</span>
                </Link>
                <Button
                  type="button"
                  variant="ghost"
                  size="sm"
                  onClick={handleLogout}
                  aria-label="Log out"
                >
                  <LogOut className="h-3.5 w-3.5" aria-hidden="true" />
                </Button>
              </>
            ) : (
              <>
                <Button variant="ghost" size="sm" asChild>
                  <Link href="/login">Log in</Link>
                </Button>
                <Button variant="primary" size="sm" asChild>
                  <Link href="/signup">
                    Get Started
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                </Button>
              </>
            )}
          </div>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-navigation-panel"
            aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#E2E8F0] bg-white text-[#111B35] transition-colors hover:bg-[#F8FAFC] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4F46E5] lg:hidden"
          >
            {mobileMenuOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </Container>

      {/* Mobile & Tablet Slide-down Drawer */}
      {mobileMenuOpen && (
        <div
          id="mobile-navigation-panel"
          className="border-t border-[#E2E8F0] bg-white shadow-lg lg:hidden"
        >
          <Container className="space-y-4 py-4">
            <nav aria-label="Mobile navigation" className="grid gap-1">
              {PRIMARY_NAV_ITEMS.map((item) => {
                const active = isActivePath(item.href);
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className={cn(
                      "flex items-center justify-between rounded-xl px-3.5 py-2.5 text-sm font-medium transition-colors",
                      active
                        ? "bg-[#EEF2FF] font-semibold text-[#4338CA]"
                        : "text-[#111B35] hover:bg-[#F8FAFC]"
                    )}
                  >
                    <span>{item.label}</span>
                    {item.badge && (
                      <span className="rounded-full bg-[#EEF2FF] px-2 py-0.5 text-[11px] font-semibold text-[#4F46E5]">
                        {item.badge}
                      </span>
                    )}
                  </Link>
                );
              })}
              <Link
                href="/search"
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center justify-between rounded-xl px-3.5 py-2.5 text-sm font-medium text-[#111B35] hover:bg-[#F8FAFC]"
              >
                <span>Search Subjects &amp; Questions</span>
              </Link>
            </nav>

            <div className="grid grid-cols-2 gap-2.5 pt-1 sm:hidden">
              {student.signedIn ? (
                <>
                  <Button variant="primary" size="md" asChild>
                    <Link
                      href="/dashboard"
                      onClick={() => setMobileMenuOpen(false)}
                    >
                      Dashboard
                    </Link>
                  </Button>
                  <Button variant="outline" size="md" type="button" onClick={handleLogout}>
                    Log out
                  </Button>
                </>
              ) : (
                <>
                  <Button variant="outline" size="md" asChild>
                    <Link href="/login" onClick={() => setMobileMenuOpen(false)}>
                      Log in
                    </Link>
                  </Button>
                  <Button variant="primary" size="md" asChild>
                    <Link href="/signup" onClick={() => setMobileMenuOpen(false)}>
                      Get Started
                    </Link>
                  </Button>
                </>
              )}
            </div>
          </Container>
        </div>
      )}
    </header>
  );
}
