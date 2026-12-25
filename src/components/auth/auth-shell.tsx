import Link from "next/link";
import { ArrowLeft, CheckCircle2 } from "lucide-react";
import { PrepUpLogo } from "@/components/brand/prepup-logo";
import { Card, CardContent } from "@/components/ui/card";

interface AuthShellProps {
  title: string;
  subtitle: string;
  children: React.ReactNode;
  footer?: React.ReactNode;
}

const TRUST_POINTS = [
  "Track progress across every syllabus unit and question",
  "Save bookmarks, study notes, and downloaded answer PDFs",
  "Personalized dashboard tuned to your University, Branch & Semester",
] as const;

export function AuthShell({ title, subtitle, children, footer }: AuthShellProps) {
  return (
    <div className="min-h-screen bg-[#F8FAFC] bg-prepup-grid">
      <div className="mx-auto flex min-h-screen max-w-6xl flex-col justify-between px-4 py-6 sm:px-6 lg:px-8">
        {/* Top bar */}
        <div className="flex items-center justify-between">
          <Link href="/" aria-label="PrepUp Home">
            <PrepUpLogo size="md" />
          </Link>
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-[#475569] hover:text-[#111B35]"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            Back to Home
          </Link>
        </div>

        {/* Center split layout */}
        <div className="my-8 grid items-center gap-10 lg:grid-cols-12">
          {/* Brand Narrative (Desktop) */}
          <div className="hidden space-y-6 lg:col-span-5 lg:block">
            <div className="rounded-3xl bg-[#111B35] p-8 text-white shadow-xl">
              <PrepUpLogo variant="dark" showTagline size="lg" />
              <h2 className="mt-6 font-display text-2xl font-bold leading-snug">
                Your Personal Exam Revision Workspace
              </h2>
              <p className="mt-2.5 text-sm leading-relaxed text-slate-300">
                Keep all your high-priority questions, personal notes, and
                downloaded PDF answers organized in one focused workspace.
              </p>
              <ul className="mt-6 space-y-3">
                {TRUST_POINTS.map((point) => (
                  <li
                    key={point}
                    className="flex items-start gap-2.5 text-sm text-slate-200"
                  >
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#818CF8]"
                      aria-hidden="true"
                    />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Auth Card */}
          <div className="mx-auto w-full max-w-md lg:col-span-7">
            <Card className="border-[#E2E8F0] shadow-card-hover">
              <CardContent className="space-y-6 p-6 sm:p-8">
                <div className="space-y-1.5">
                  <h1 className="font-display text-2xl font-extrabold tracking-tight text-[#111B35]">
                    {title}
                  </h1>
                  <p className="text-sm text-[#475569]">{subtitle}</p>
                </div>

                {children}

                {footer && (
                  <div className="border-t border-[#F1F5F9] pt-4 text-center text-sm text-[#475569]">
                    {footer}
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
        </div>

        <p className="text-center text-xs text-[#64748B]">
          PrepUp Student Portal Preview · Local session persistence ready for Phase 6 Supabase Auth
        </p>
      </div>
    </div>
  );
}
