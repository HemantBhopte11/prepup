"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowRight, Lock, Mail, Sparkles } from "lucide-react";
import { AuthShell } from "@/components/auth/auth-shell";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { signInDemoStudent, signInStudent } from "@/lib/student-store";

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);

  function handleSubmit(event: React.FormEvent) {
    event.preventDefault();
    if (!email.trim() || !password.trim()) {
      setError("Enter both your email address and password.");
      return;
    }
    setError(null);
    signInStudent({ email, provider: "email" });
    router.push("/dashboard");
  }

  function handleGoogleLogin() {
    signInStudent({
      email: "aarav.sharma@gmail.com",
      name: "Aarav Sharma",
      provider: "google",
    });
    router.push("/dashboard");
  }

  function handleDemoLogin() {
    signInDemoStudent();
    router.push("/dashboard");
  }

  return (
    <AuthShell
      title="Welcome back to PrepUp"
      subtitle="Sign in to access your study progress, bookmarks, notes, and personalized RGPV dashboard."
      footer={
        <span>
          New to PrepUp?{" "}
          <Link href="/signup" className="font-semibold text-[#4F46E5] hover:underline">
            Create a free student account
          </Link>
        </span>
      }
    >
      <div className="space-y-4">
        <Button
          type="button"
          variant="secondary"
          className="w-full"
          onClick={handleDemoLogin}
        >
          <Sparkles className="h-4 w-4" aria-hidden="true" />
          One-Click Demo Login (RGPV CSE Sem 3)
        </Button>

        <Button
          type="button"
          variant="outline"
          className="w-full"
          onClick={handleGoogleLogin}
        >
          <span className="font-display font-bold text-[#4F46E5]">G</span>
          Continue with Google
        </Button>

        <div className="relative flex items-center py-1">
          <div className="grow border-t border-[#E2E8F0]" />
          <span className="mx-3 text-xs font-medium uppercase tracking-wider text-[#94A3B8]">
            or sign in with email
          </span>
          <div className="grow border-t border-[#E2E8F0]" />
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <label className="block space-y-1.5">
            <span className="text-xs font-semibold text-[#111B35]">
              Email Address
            </span>
            <Input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="student@rgpv.ac.in"
              leadingIcon={<Mail className="h-4 w-4" />}
              autoComplete="email"
            />
          </label>

          <div className="space-y-1.5">
            <div className="flex items-center justify-between">
              <label
                htmlFor="login-password"
                className="text-xs font-semibold text-[#111B35]"
              >
                Password
              </label>
              <Link
                href="/forgot-password"
                className="text-xs font-semibold text-[#4F46E5] hover:underline"
              >
                Forgot password?
              </Link>
            </div>
            <Input
              id="login-password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter password"
              leadingIcon={<Lock className="h-4 w-4" />}
              autoComplete="current-password"
            />
          </div>

          {error && (
            <p className="rounded-xl border border-rose-200 bg-rose-50 px-3.5 py-2 text-xs font-medium text-rose-700">
              {error}
            </p>
          )}

          <Button type="submit" variant="primary" size="lg" className="w-full">
            Sign In to Dashboard
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Button>
        </form>
      </div>
    </AuthShell>
  );
}
