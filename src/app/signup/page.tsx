"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowRight, Lock, Mail, User } from "lucide-react";
import { AuthShell } from "@/components/auth/auth-shell";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { BRANCHES, UNIVERSITIES } from "@/data/catalog";
import { signInStudent, signUpStudent } from "@/lib/student-store";

export default function SignUpPage() {
  const router = useRouter();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [universityId, setUniversityId] = useState("rgpv");
  const [branchId, setBranchId] = useState("cse");
  const [semester, setSemester] = useState(3);
  const [error, setError] = useState<string | null>(null);

  const availableBranches = useMemo(
    () => BRANCHES.filter((b) => b.universityId === universityId),
    [universityId]
  );

  const activeBranch =
    availableBranches.find((b) => b.id === branchId) ?? availableBranches[0];
  const availableSemesters = activeBranch?.semesters ?? [3];
  const activeSemester = availableSemesters.includes(semester)
    ? semester
    : availableSemesters[0];

  function handleSubmit(event: React.FormEvent) {
    event.preventDefault();
    if (!name.trim() || !email.trim() || password.length < 6) {
      setError("Enter your name, valid email, and a password (6+ characters).");
      return;
    }
    setError(null);
    signUpStudent({
      name,
      email,
      universityId,
      branchId: activeBranch?.id ?? "cse",
      semester: activeSemester,
    });
    router.push("/verify-email");
  }

  function handleGoogleSignup() {
    signInStudent({
      email: "aarav.sharma@gmail.com",
      name: "Aarav Sharma",
      provider: "google",
    });
    router.push("/dashboard");
  }

  return (
    <AuthShell
      title="Create your PrepUp account"
      subtitle="Personalize your university, branch, and semester to track study progress and bookmarks."
      footer={
        <span>
          Already have an account?{" "}
          <Link href="/login" className="font-semibold text-[#4F46E5] hover:underline">
            Log in
          </Link>
        </span>
      }
    >
      <div className="space-y-4">
        <Button
          type="button"
          variant="outline"
          className="w-full"
          onClick={handleGoogleSignup}
        >
          <span className="font-display font-bold text-[#4F46E5]">G</span>
          Sign up with Google
        </Button>

        <div className="relative flex items-center py-1">
          <div className="grow border-t border-[#E2E8F0]" />
          <span className="mx-3 text-xs font-medium uppercase tracking-wider text-[#94A3B8]">
            or create with email
          </span>
          <div className="grow border-t border-[#E2E8F0]" />
        </div>

        <form onSubmit={handleSubmit} className="space-y-3.5">
          <label className="block space-y-1.5">
            <span className="text-xs font-semibold text-[#111B35]">Full Name</span>
            <Input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Aarav Sharma"
              leadingIcon={<User className="h-4 w-4" />}
              autoComplete="name"
            />
          </label>

          <label className="block space-y-1.5">
            <span className="text-xs font-semibold text-[#111B35]">Email Address</span>
            <Input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="aarav@rgpv.ac.in"
              leadingIcon={<Mail className="h-4 w-4" />}
              autoComplete="email"
            />
          </label>

          <label className="block space-y-1.5">
            <span className="text-xs font-semibold text-[#111B35]">Password</span>
            <Input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Minimum 6 characters"
              leadingIcon={<Lock className="h-4 w-4" />}
              autoComplete="new-password"
            />
          </label>

          <div className="grid gap-3 sm:grid-cols-3">
            <label className="space-y-1.5">
              <span className="text-xs font-semibold text-[#111B35]">University</span>
              <select
                value={universityId}
                onChange={(e) => {
                  const nextUni = e.target.value;
                  setUniversityId(nextUni);
                  const firstBranch = BRANCHES.find(
                    (b) => b.universityId === nextUni
                  );
                  if (firstBranch) {
                    setBranchId(firstBranch.id);
                    setSemester(firstBranch.semesters[0]);
                  }
                }}
                className="h-10 w-full rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] px-2.5 text-xs font-medium text-[#111B35]"
              >
                {UNIVERSITIES.filter((u) =>
                  BRANCHES.some((b) => b.universityId === u.id)
                ).map((u) => (
                  <option key={u.id} value={u.id}>
                    {u.shortName}
                  </option>
                ))}
              </select>
            </label>

            <label className="space-y-1.5">
              <span className="text-xs font-semibold text-[#111B35]">Branch</span>
              <select
                value={activeBranch?.id ?? ""}
                onChange={(e) => setBranchId(e.target.value)}
                className="h-10 w-full rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] px-2.5 text-xs font-medium text-[#111B35]"
              >
                {availableBranches.map((b) => (
                  <option key={b.id} value={b.id}>
                    {b.shortName}
                  </option>
                ))}
              </select>
            </label>

            <label className="space-y-1.5">
              <span className="text-xs font-semibold text-[#111B35]">Semester</span>
              <select
                value={activeSemester}
                onChange={(e) => setSemester(Number(e.target.value))}
                className="h-10 w-full rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] px-2.5 text-xs font-medium text-[#111B35]"
              >
                {availableSemesters.map((s) => (
                  <option key={s} value={s}>
                    Sem {s}
                  </option>
                ))}
              </select>
            </label>
          </div>

          {error && (
            <p className="rounded-xl border border-rose-200 bg-rose-50 px-3.5 py-2 text-xs font-medium text-rose-700">
              {error}
            </p>
          )}

          <Button type="submit" variant="primary" size="lg" className="w-full">
            Create Account
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Button>
        </form>
      </div>
    </AuthShell>
  );
}
