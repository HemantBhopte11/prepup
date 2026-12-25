"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, CheckCircle2, Mail } from "lucide-react";
import { AuthShell } from "@/components/auth/auth-shell";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(event: React.FormEvent) {
    event.preventDefault();
    if (!email.trim()) return;
    setSubmitted(true);
  }

  return (
    <AuthShell
      title="Reset your password"
      subtitle="Enter the email registered with your PrepUp account to receive a password reset link."
      footer={
        <span>
          Remembered your password?{" "}
          <Link href="/login" className="font-semibold text-[#4F46E5] hover:underline">
            Return to login
          </Link>
        </span>
      }
    >
      {submitted ? (
        <div className="space-y-4 rounded-2xl border border-emerald-200 bg-emerald-50/70 p-5">
          <div className="flex items-center gap-2 text-emerald-800">
            <CheckCircle2 className="h-5 w-5" aria-hidden="true" />
            <h2 className="font-display text-base font-bold">
              Reset link simulated
            </h2>
          </div>
          <p className="text-sm leading-relaxed text-emerald-900">
            In production (Phase 6 Supabase Auth), a password recovery link is
            emailed to <strong>{email}</strong>. You can continue right now by
            signing in via the Login page.
          </p>
          <div className="flex flex-wrap gap-2.5">
            <Button variant="primary" size="sm" asChild>
              <Link href="/login">
                Back to Login
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </Button>
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={() => setSubmitted(false)}
            >
              Try another email
            </Button>
          </div>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-4">
          <label className="block space-y-1.5">
            <span className="text-xs font-semibold text-[#111B35]">
              Registered Email Address
            </span>
            <Input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="student@rgpv.ac.in"
              leadingIcon={<Mail className="h-4 w-4" />}
              autoComplete="email"
            />
          </label>

          <Button type="submit" variant="primary" size="lg" className="w-full">
            Send Reset Link
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Button>
        </form>
      )}
    </AuthShell>
  );
}
