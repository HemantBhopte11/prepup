"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowRight, Lock, Menu, Sparkles, X } from "lucide-react";
import { PrepUpLogo } from "@/components/brand/prepup-logo";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { PRIMARY_NAV_ITEMS } from "@/config/navigation";
import { cn } from "@/lib/utils";

export function SiteHeader() {
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [loginNoticeOpen, setLoginNoticeOpen] = useState(false);

  useEffect(() => {
    if (!mobileMenuOpen && !loginNoticeOpen) return;

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setMobileMenuOpen(false);
        setLoginNoticeOpen(false);
      }
    }

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [mobileMenuOpen, loginNoticeOpen]);

  function isActivePath(href: string): boolean {
    if (href === "/") return pathname === "/";
    if (href.startsWith("/subjects") && pathname.startsWith("/subjects")) return true;
    return pathname === href || pathname.startsWith(`${href}/`);
  }

  return (
    <>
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
          <div className="flex items-center gap-2.5">
            <div className="hidden items-center gap-2 sm:flex">
              <Button
                variant="ghost"
                size="sm"
                type="button"
                onClick={() => setLoginNoticeOpen(true)}
              >
                Log in
              </Button>
              <Button variant="primary" size="sm" asChild>
                <Link href="/explore">
                  Get Started
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </Button>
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
              </nav>

              <div className="grid grid-cols-2 gap-2.5 pt-1 sm:hidden">
                <Button
                  variant="outline"
                  size="md"
                  type="button"
                  onClick={() => {
                    setMobileMenuOpen(false);
                    setLoginNoticeOpen(true);
                  }}
                >
                  Log in
                </Button>
                <Button variant="primary" size="md" asChild>
                  <Link href="/explore" onClick={() => setMobileMenuOpen(false)}>
                    Get Started
                  </Link>
                </Button>
              </div>
            </Container>
          </div>
        )}
      </header>

      {/* Lightweight Phase 3 Student Account Preview Modal */}
      {loginNoticeOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#111B35]/55 p-4 backdrop-blur-xs print:hidden"
          role="dialog"
          aria-modal="true"
          aria-labelledby="student-auth-modal-title"
          onClick={() => setLoginNoticeOpen(false)}
        >
          <div
            className="w-full max-w-md rounded-2xl border border-[#E2E8F0] bg-white p-6 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-3">
              <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[#EEF2FF] text-[#4F46E5]">
                <Lock className="h-5 w-5" aria-hidden="true" />
              </div>
              <button
                type="button"
                onClick={() => setLoginNoticeOpen(false)}
                aria-label="Close login preview"
                className="rounded-lg p-1.5 text-[#64748B] transition-colors hover:bg-[#F1F5F9] hover:text-[#111B35]"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <div className="mt-4 space-y-2">
              <span className="inline-flex items-center gap-1 rounded-full bg-[#EEF2FF] px-2.5 py-0.5 text-xs font-semibold text-[#4338CA]">
                <Sparkles className="h-3 w-3" aria-hidden="true" />
                Coming in Phase 3
              </span>
              <h2
                id="student-auth-modal-title"
                className="font-display text-xl font-bold text-[#111B35]"
              >
                Student Accounts &amp; Synced Bookmarks
              </h2>
              <p className="text-sm leading-relaxed text-[#475569]">
                All public question banks, exam-ready answers, and previous-year
                papers are completely open to browse right now without signing in.
                Local question bookmarks work immediately, and cloud accounts arrive
                in Phase 3.
              </p>
            </div>

            <div className="mt-6 flex flex-col gap-2.5 sm:flex-row">
              <Button variant="primary" className="flex-1" asChild>
                <Link href="/explore" onClick={() => setLoginNoticeOpen(false)}>
                  Browse Subjects
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </Button>
              <Button variant="outline" className="flex-1" asChild>
                <Link href="/papers" onClick={() => setLoginNoticeOpen(false)}>
                  PYQ Archive
                </Link>
              </Button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
