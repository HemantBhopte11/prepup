"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowRight, CheckCircle2, MailCheck } from "lucide-react";
import { AuthShell } from "@/components/auth/auth-shell";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useStudentState, verifyStudentEmail } from "@/lib/student-store";

export default function VerifyEmailPage() {
  const router = useRouter();
  const student = useStudentState();
  const [code, setCode] = useState("123456");
  const [resent, setResent] = useState(false);

  function handleConfirm(event: React.FormEvent) {
    event.preventDefault();
    if (!code.trim()) return;
    verifyStudentEmail();
    router.push("/dashboard");
  }

  return (
    <AuthShell
      title="Verify your email address"
      subtitle="Confirm your student email to unlock synced bookmarks, notes, and study progress."
      footer={
        <span>
          Want to switch accounts?{" "}
          <Link href="/login" className="font-semibold text-[#4F46E5] hover:underline">
            Return to login
          </Link>
        </span>
      }
    >
      <div className="space-y-5">
        <div className="flex items-start gap-3 rounded-xl border border-[#E0E7FF] bg-[#EEF2FF]/60 p-4">
          <MailCheck className="mt-0.5 h-5 w-5 shrink-0 text-[#4F46E5]" aria-hidden="true" />
          <div className="space-y-1 text-xs sm:text-sm">
            <p className="font-semibold text-[#111B35]">
              Verification code sent to{" "}
              <span className="text-[#4F46E5]">{student.profile.email}</span>
            </p>
            <p className="text-[#475569]">
              Use demo code <code className="font-mono font-bold">123456</code>{" "}
              below to verify immediately.
            </p>
          </div>
        </div>

        {student.profile.emailVerified ? (
          <div className="space-y-4 rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-900">
            <p className="flex items-center gap-2 font-semibold">
              <CheckCircle2 className="h-4 w-4 text-emerald-700" aria-hidden="true" />
              Your email is already verified!
            </p>
            <Button variant="primary" className="w-full" asChild>
              <Link href="/dashboard">
                Open Student Dashboard
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </Button>
          </div>
        ) : (
          <form onSubmit={handleConfirm} className="space-y-4">
            <label className="block space-y-1.5">
              <span className="text-xs font-semibold text-[#111B35]">
                6-Digit Verification Code
              </span>
              <Input
                type="text"
                value={code}
                onChange={(e) => setCode(e.target.value)}
                placeholder="123456"
                maxLength={6}
                className="font-mono tracking-widest"
              />
            </label>

            <Button type="submit" variant="primary" size="lg" className="w-full">
              Verify &amp; Continue to Dashboard
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Button>

            <div className="flex items-center justify-between text-xs text-[#64748B]">
              <button
                type="button"
                onClick={() => setResent(true)}
                className="font-semibold text-[#4F46E5] hover:underline"
              >
                {resent ? "Demo code resent!" : "Resend verification code"}
              </button>
              <Link href="/dashboard" className="hover:underline">
                Skip for now →
              </Link>
            </div>
          </form>
        )}
      </div>
    </AuthShell>
  );
}
