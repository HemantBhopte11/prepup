"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { CheckCircle2, LogOut, Save, ShieldCheck } from "lucide-react";
import { StudentPortalShell } from "@/components/student/student-portal-shell";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { BRANCHES, UNIVERSITIES } from "@/data/catalog";
import {
  signOutStudent,
  updateStudentProfile,
  useStudentState,
} from "@/lib/student-store";

export default function SettingsPage() {
  const router = useRouter();
  const student = useStudentState();

  const [nameDraft, setNameDraft] = useState<string | null>(null);
  const [emailDraft, setEmailDraft] = useState<string | null>(null);
  const [uniDraft, setUniDraft] = useState<string | null>(null);
  const [branchDraft, setBranchDraft] = useState<string | null>(null);
  const [semDraft, setSemDraft] = useState<number | null>(null);
  const [sessionDraft, setSessionDraft] = useState<string | null>(null);
  const [savedNotice, setSavedNotice] = useState(false);

  const name = nameDraft ?? student.profile.name;
  const email = emailDraft ?? student.profile.email;
  const universityId = uniDraft ?? student.profile.universityId;
  const branchId = branchDraft ?? student.profile.branchId;
  const semester = semDraft ?? student.profile.semester;
  const targetSession = sessionDraft ?? student.profile.targetExamSession;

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

  function handleSave(event: React.FormEvent) {
    event.preventDefault();
    updateStudentProfile({
      name: name.trim() || student.profile.name,
      email: email.trim() || student.profile.email,
      universityId,
      branchId: activeBranch?.id ?? "cse",
      semester: activeSemester,
      targetExamSession: targetSession.trim() || "May/June 2025",
    });
    setNameDraft(null);
    setEmailDraft(null);
    setUniDraft(null);
    setBranchDraft(null);
    setSemDraft(null);
    setSessionDraft(null);
    setSavedNotice(true);
    window.setTimeout(() => setSavedNotice(false), 2500);
  }

  return (
    <StudentPortalShell>
      <div className="space-y-6">
        <div>
          <h1 className="font-display text-2xl font-extrabold text-[#111B35]">
            Profile &amp; Account Settings
          </h1>
          <p className="text-sm text-[#475569]">
            Update your student details and active curriculum preferences.
          </p>
        </div>

        <Card>
          <CardHeader className="border-b border-[#F1F5F9]">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <CardTitle className="text-base">Student Profile</CardTitle>
              <Badge variant={student.profile.emailVerified ? "success" : "warning"}>
                <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
                {student.profile.emailVerified ? "Email Verified" : "Unverified"}
              </Badge>
            </div>
          </CardHeader>

          <CardContent className="pt-6">
            <form onSubmit={handleSave} className="space-y-5">
              <div className="grid gap-4 sm:grid-cols-2">
                <label className="space-y-1.5">
                  <span className="text-xs font-semibold text-[#111B35]">
                    Full Name
                  </span>
                  <Input
                    value={name}
                    onChange={(e) => setNameDraft(e.target.value)}
                    placeholder="Aarav Sharma"
                  />
                </label>

                <label className="space-y-1.5">
                  <span className="text-xs font-semibold text-[#111B35]">
                    Email Address
                  </span>
                  <Input
                    type="email"
                    value={email}
                    onChange={(e) => setEmailDraft(e.target.value)}
                    placeholder="student@rgpv.ac.in"
                  />
                </label>
              </div>

              <div className="grid gap-4 sm:grid-cols-3">
                <label className="space-y-1.5">
                  <span className="text-xs font-semibold text-[#111B35]">
                    University
                  </span>
                  <select
                    value={universityId}
                    onChange={(e) => {
                      const nextUni = e.target.value;
                      setUniDraft(nextUni);
                      const firstBranch = BRANCHES.find(
                        (b) => b.universityId === nextUni
                      );
                      if (firstBranch) {
                        setBranchDraft(firstBranch.id);
                        setSemDraft(firstBranch.semesters[0]);
                      }
                    }}
                    className="h-11 w-full rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] px-3 text-sm font-medium text-[#111B35]"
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
                  <span className="text-xs font-semibold text-[#111B35]">
                    Branch
                  </span>
                  <select
                    value={activeBranch?.id ?? ""}
                    onChange={(e) => setBranchDraft(e.target.value)}
                    className="h-11 w-full rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] px-3 text-sm font-medium text-[#111B35]"
                  >
                    {availableBranches.map((b) => (
                      <option key={b.id} value={b.id}>
                        {b.name}
                      </option>
                    ))}
                  </select>
                </label>

                <label className="space-y-1.5">
                  <span className="text-xs font-semibold text-[#111B35]">
                    Semester
                  </span>
                  <select
                    value={activeSemester}
                    onChange={(e) => setSemDraft(Number(e.target.value))}
                    className="h-11 w-full rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] px-3 text-sm font-medium text-[#111B35]"
                  >
                    {availableSemesters.map((s) => (
                      <option key={s} value={s}>
                        Semester {s}
                      </option>
                    ))}
                  </select>
                </label>
              </div>

              <label className="block space-y-1.5 sm:max-w-xs">
                <span className="text-xs font-semibold text-[#111B35]">
                  Target Exam Session
                </span>
                <Input
                  value={targetSession}
                  onChange={(e) => setSessionDraft(e.target.value)}
                  placeholder="May/June 2025"
                />
              </label>

              {savedNotice && (
                <p className="inline-flex items-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50 px-3.5 py-2 text-xs font-semibold text-emerald-800">
                  <CheckCircle2 className="h-4 w-4 text-emerald-700" aria-hidden="true" />
                  Profile preferences saved!
                </p>
              )}

              <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#F1F5F9] pt-5">
                <div className="flex items-center gap-3">
                  <Button type="submit" variant="primary" size="md">
                    <Save className="h-4 w-4" aria-hidden="true" />
                    Save Changes
                  </Button>
                  {!student.profile.emailVerified && (
                    <Button variant="outline" size="md" asChild>
                      <Link href="/verify-email">Verify Email</Link>
                    </Button>
                  )}
                </div>

                <Button
                  type="button"
                  variant="outline"
                  size="md"
                  onClick={() => {
                    signOutStudent();
                    router.push("/login");
                  }}
                >
                  <LogOut className="h-4 w-4" aria-hidden="true" />
                  Sign Out
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>
      </div>
    </StudentPortalShell>
  );
}
