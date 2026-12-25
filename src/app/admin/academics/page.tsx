"use client";

import { useState } from "react";
import { Pencil, Plus, Trash2, X } from "lucide-react";
import { AdminShell } from "@/components/admin/admin-shell";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import {
  deleteBranch,
  deleteChapter,
  deleteScheme,
  deleteSemester,
  deleteSubject,
  deleteTopic,
  deleteUniversity,
  upsertBranch,
  upsertChapter,
  upsertScheme,
  upsertSemester,
  upsertSubject,
  upsertTopic,
  upsertUniversity,
  useAdminState,
} from "@/lib/admin-store";
import { cn } from "@/lib/utils";

type AcademicTab =
  | "universities"
  | "branches"
  | "schemes"
  | "semesters"
  | "subjects"
  | "chapters"
  | "topics";

const TABS: readonly { id: AcademicTab; label: string }[] = [
  { id: "universities", label: "Universities" },
  { id: "branches", label: "Branches" },
  { id: "schemes", label: "Academic Schemes" },
  { id: "semesters", label: "Semesters" },
  { id: "subjects", label: "Subjects" },
  { id: "chapters", label: "Chapters" },
  { id: "topics", label: "Topics" },
] as const;

export default function AdminAcademicsPage() {
  const admin = useAdminState();
  const [tab, setTab] = useState<AcademicTab>("universities");

  // Form states per active tab (reset cleanly on submit or cancel)
  const [editingId, setEditingId] = useState<string | null>(null);
  const [fieldA, setFieldA] = useState("");
  const [fieldB, setFieldB] = useState("");
  const [fieldC, setFieldC] = useState("");
  const [parentId, setParentId] = useState("");
  const [numVal, setNumVal] = useState("3");

  function resetForm() {
    setEditingId(null);
    setFieldA("");
    setFieldB("");
    setFieldC("");
    setParentId("");
    setNumVal("3");
  }

  function handleTabChange(next: AcademicTab) {
    setTab(next);
    resetForm();
  }

  function handleSubmit(event: React.FormEvent) {
    event.preventDefault();
    const id = editingId ?? `${tab}-${Date.now()}`;

    switch (tab) {
      case "universities":
        if (!fieldA.trim() || !fieldB.trim()) return;
        upsertUniversity({
          id,
          shortName: fieldA.trim(),
          fullName: fieldB.trim(),
          location: fieldC.trim() || "India",
          status: "Active",
        });
        break;
      case "branches":
        if (!fieldA.trim() || !fieldB.trim()) return;
        upsertBranch({
          id,
          universityId: parentId || admin.universities[0]?.id || "rgpv",
          code: fieldA.trim().toUpperCase(),
          name: fieldB.trim(),
          shortName: fieldC.trim() || fieldA.trim().toUpperCase(),
        });
        break;
      case "schemes":
        if (!fieldA.trim()) return;
        upsertScheme({
          id,
          universityId: parentId || admin.universities[0]?.id || "rgpv",
          name: fieldA.trim(),
          effectiveYears: fieldB.trim() || "2024–2028",
          gradingModel: fieldC.trim() || "70 Theory + 30 Internal",
        });
        break;
      case "semesters":
        upsertSemester({
          id,
          branchId: parentId || admin.branches[0]?.id || "cse",
          number: Number(numVal) || 1,
          label: fieldA.trim() || `Semester ${Number(numVal) || 1}`,
        });
        break;
      case "subjects":
        if (!fieldA.trim() || !fieldB.trim()) return;
        upsertSubject({
          id,
          universityId: admin.universities[0]?.id || "rgpv",
          branchId: parentId || admin.branches[0]?.id || "cse",
          semester: Number(numVal) || 3,
          code: fieldA.trim().toUpperCase(),
          name: fieldB.trim(),
          credits: Number(fieldC) || 4,
        });
        break;
      case "chapters":
        if (!fieldA.trim()) return;
        upsertChapter({
          id,
          subjectId: parentId || admin.subjects[0]?.id || "cs-303",
          number: Number(numVal) || 1,
          title: fieldA.trim(),
        });
        break;
      case "topics":
        if (!fieldA.trim()) return;
        upsertTopic({
          id,
          chapterId: parentId || admin.chapters[0]?.id || "cs-303-u1",
          name: fieldA.trim(),
        });
        break;
    }

    resetForm();
  }

  return (
    <AdminShell>
      <div className="space-y-6">
        <div>
          <h1 className="font-display text-2xl font-extrabold text-[#111B35]">
            Academic Structure Management (CRUD)
          </h1>
          <p className="text-sm text-[#475569]">
            Create, edit, and remove Universities, Branches, Schemes, Semesters,
            Subjects, Chapters, and Topics.
          </p>
        </div>

        {/* 7-Entity Tabs */}
        <div className="flex flex-wrap gap-2">
          {TABS.map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => handleTabChange(t.id)}
              className={cn(
                "rounded-xl border px-3.5 py-2 text-xs font-semibold transition-colors",
                tab === t.id
                  ? "border-[#4F46E5] bg-[#4F46E5] text-white"
                  : "border-[#E2E8F0] bg-white text-[#475569] hover:text-[#111B35]"
              )}
            >
              {t.label}
            </button>
          ))}
        </div>

        {/* Create / Update Form */}
        <Card>
          <CardHeader className="border-b border-[#F1F5F9]">
            <div className="flex items-center justify-between">
              <CardTitle className="flex items-center gap-2 text-base">
                <Plus className="h-4 w-4 text-[#4F46E5]" aria-hidden="true" />
                {editingId ? `Edit ${tab.slice(0, -1)}` : `Add to ${tab}`}
              </CardTitle>
              {editingId && (
                <Button
                  type="button"
                  variant="ghost"
                  size="sm"
                  onClick={resetForm}
                >
                  <X className="h-3.5 w-3.5" aria-hidden="true" />
                  Cancel Edit
                </Button>
              )}
            </div>
          </CardHeader>

          <CardContent className="pt-5">
            <form onSubmit={handleSubmit} className="grid gap-3 sm:grid-cols-4">
              {tab === "universities" && (
                <>
                  <Input
                    value={fieldA}
                    onChange={(e) => setFieldA(e.target.value)}
                    placeholder="Short name (e.g., MANIT)"
                    required
                  />
                  <Input
                    value={fieldB}
                    onChange={(e) => setFieldB(e.target.value)}
                    placeholder="Full university name"
                    required
                  />
                  <Input
                    value={fieldC}
                    onChange={(e) => setFieldC(e.target.value)}
                    placeholder="City, State"
                  />
                </>
              )}

              {tab === "branches" && (
                <>
                  <select
                    aria-label="University"
                    value={parentId || admin.universities[0]?.id || "rgpv"}
                    onChange={(e) => setParentId(e.target.value)}
                    className="h-11 rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] px-3 text-sm"
                  >
                    {admin.universities.map((u) => (
                      <option key={u.id} value={u.id}>
                        {u.shortName}
                      </option>
                    ))}
                  </select>
                  <Input
                    value={fieldA}
                    onChange={(e) => setFieldA(e.target.value)}
                    placeholder="Code (e.g., ME)"
                    required
                  />
                  <Input
                    value={fieldB}
                    onChange={(e) => setFieldB(e.target.value)}
                    placeholder="Branch full name"
                    required
                  />
                </>
              )}

              {tab === "schemes" && (
                <>
                  <select
                    aria-label="University"
                    value={parentId || admin.universities[0]?.id || "rgpv"}
                    onChange={(e) => setParentId(e.target.value)}
                    className="h-11 rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] px-3 text-sm"
                  >
                    {admin.universities.map((u) => (
                      <option key={u.id} value={u.id}>
                        {u.shortName}
                      </option>
                    ))}
                  </select>
                  <Input
                    value={fieldA}
                    onChange={(e) => setFieldA(e.target.value)}
                    placeholder="Scheme name (e.g., NEP 2024)"
                    required
                  />
                  <Input
                    value={fieldB}
                    onChange={(e) => setFieldB(e.target.value)}
                    placeholder="Effective years (2024–2028)"
                  />
                </>
              )}

              {tab === "semesters" && (
                <>
                  <select
                    aria-label="Branch"
                    value={parentId || admin.branches[0]?.id || "cse"}
                    onChange={(e) => setParentId(e.target.value)}
                    className="h-11 rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] px-3 text-sm"
                  >
                    {admin.branches.map((b) => (
                      <option key={b.id} value={b.id}>
                        {b.shortName} — {b.name}
                      </option>
                    ))}
                  </select>
                  <Input
                    type="number"
                    min={1}
                    max={8}
                    value={numVal}
                    onChange={(e) => setNumVal(e.target.value)}
                    placeholder="Semester #"
                  />
                  <Input
                    value={fieldA}
                    onChange={(e) => setFieldA(e.target.value)}
                    placeholder="Label (e.g., Semester 6)"
                  />
                </>
              )}

              {tab === "subjects" && (
                <>
                  <select
                    aria-label="Branch"
                    value={parentId || admin.branches[0]?.id || "cse"}
                    onChange={(e) => setParentId(e.target.value)}
                    className="h-11 rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] px-3 text-sm"
                  >
                    {admin.branches.map((b) => (
                      <option key={b.id} value={b.id}>
                        {b.shortName}
                      </option>
                    ))}
                  </select>
                  <Input
                    value={fieldA}
                    onChange={(e) => setFieldA(e.target.value)}
                    placeholder="Code (e.g., CS-601)"
                    required
                  />
                  <Input
                    value={fieldB}
                    onChange={(e) => setFieldB(e.target.value)}
                    placeholder="Subject name"
                    required
                  />
                </>
              )}

              {tab === "chapters" && (
                <>
                  <select
                    aria-label="Subject"
                    value={parentId || admin.subjects[0]?.id || "cs-303"}
                    onChange={(e) => setParentId(e.target.value)}
                    className="h-11 rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] px-3 text-sm"
                  >
                    {admin.subjects.map((s) => (
                      <option key={s.id} value={s.id}>
                        {s.code} · {s.name}
                      </option>
                    ))}
                  </select>
                  <Input
                    type="number"
                    min={1}
                    max={10}
                    value={numVal}
                    onChange={(e) => setNumVal(e.target.value)}
                    placeholder="Unit #"
                  />
                  <Input
                    value={fieldA}
                    onChange={(e) => setFieldA(e.target.value)}
                    placeholder="Chapter / Unit title"
                    required
                  />
                </>
              )}

              {tab === "topics" && (
                <>
                  <select
                    aria-label="Chapter"
                    value={parentId || admin.chapters[0]?.id || "cs-303-u1"}
                    onChange={(e) => setParentId(e.target.value)}
                    className="h-11 rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] px-3 text-sm sm:col-span-2"
                  >
                    {admin.chapters.map((c) => (
                      <option key={c.id} value={c.id}>
                        Unit {c.number} · {c.title}
                      </option>
                    ))}
                  </select>
                  <Input
                    value={fieldA}
                    onChange={(e) => setFieldA(e.target.value)}
                    placeholder="Topic name"
                    required
                  />
                </>
              )}

              <Button type="submit" variant="primary" className="h-11">
                {editingId ? "Update Record" : "Create Record"}
              </Button>
            </form>
          </CardContent>
        </Card>

        {/* Records List */}
        <Card>
          <CardHeader className="border-b border-[#F1F5F9]">
            <CardTitle className="text-base capitalize">{tab} Directory</CardTitle>
          </CardHeader>
          <CardContent className="divide-y divide-[#F1F5F9] pt-2">
            {tab === "universities" &&
              admin.universities.map((u) => (
                <CrudRow
                  key={u.id}
                  badge={u.shortName}
                  title={u.fullName}
                  subtitle={`${u.location} · ${u.status}`}
                  onEdit={() => {
                    setEditingId(u.id);
                    setFieldA(u.shortName);
                    setFieldB(u.fullName);
                    setFieldC(u.location);
                  }}
                  onDelete={() => deleteUniversity(u.id)}
                />
              ))}

            {tab === "branches" &&
              admin.branches.map((b) => (
                <CrudRow
                  key={b.id}
                  badge={b.shortName}
                  title={b.name}
                  subtitle={`University: ${b.universityId.toUpperCase()} · Code: ${b.code}`}
                  onEdit={() => {
                    setEditingId(b.id);
                    setParentId(b.universityId);
                    setFieldA(b.code);
                    setFieldB(b.name);
                    setFieldC(b.shortName);
                  }}
                  onDelete={() => deleteBranch(b.id)}
                />
              ))}

            {tab === "schemes" &&
              admin.schemes.map((sc) => (
                <CrudRow
                  key={sc.id}
                  badge={sc.effectiveYears}
                  title={sc.name}
                  subtitle={`${sc.universityId.toUpperCase()} · ${sc.gradingModel}`}
                  onEdit={() => {
                    setEditingId(sc.id);
                    setParentId(sc.universityId);
                    setFieldA(sc.name);
                    setFieldB(sc.effectiveYears);
                    setFieldC(sc.gradingModel);
                  }}
                  onDelete={() => deleteScheme(sc.id)}
                />
              ))}

            {tab === "semesters" &&
              admin.semesters.map((sem) => (
                <CrudRow
                  key={sem.id}
                  badge={`Sem ${sem.number}`}
                  title={sem.label}
                  subtitle={`Branch ID: ${sem.branchId}`}
                  onEdit={() => {
                    setEditingId(sem.id);
                    setParentId(sem.branchId);
                    setNumVal(String(sem.number));
                    setFieldA(sem.label);
                  }}
                  onDelete={() => deleteSemester(sem.id)}
                />
              ))}

            {tab === "subjects" &&
              admin.subjects.map((sub) => (
                <CrudRow
                  key={sub.id}
                  badge={sub.code}
                  title={sub.name}
                  subtitle={`Sem ${sub.semester} · Branch ${sub.branchId.toUpperCase()} · ${sub.credits} Credits`}
                  onEdit={() => {
                    setEditingId(sub.id);
                    setParentId(sub.branchId);
                    setNumVal(String(sub.semester));
                    setFieldA(sub.code);
                    setFieldB(sub.name);
                    setFieldC(String(sub.credits));
                  }}
                  onDelete={() => deleteSubject(sub.id)}
                />
              ))}

            {tab === "chapters" &&
              admin.chapters.map((ch) => (
                <CrudRow
                  key={ch.id}
                  badge={`Unit ${ch.number}`}
                  title={ch.title}
                  subtitle={`Subject: ${ch.subjectId.toUpperCase()}`}
                  onEdit={() => {
                    setEditingId(ch.id);
                    setParentId(ch.subjectId);
                    setNumVal(String(ch.number));
                    setFieldA(ch.title);
                  }}
                  onDelete={() => deleteChapter(ch.id)}
                />
              ))}

            {tab === "topics" &&
              admin.topics.map((tp) => (
                <CrudRow
                  key={tp.id}
                  badge="Topic"
                  title={tp.name}
                  subtitle={`Chapter ID: ${tp.chapterId}`}
                  onEdit={() => {
                    setEditingId(tp.id);
                    setParentId(tp.chapterId);
                    setFieldA(tp.name);
                  }}
                  onDelete={() => deleteTopic(tp.id)}
                />
              ))}
          </CardContent>
        </Card>
      </div>
    </AdminShell>
  );
}

function CrudRow({
  badge,
  title,
  subtitle,
  onEdit,
  onDelete,
}: {
  badge: string;
  title: string;
  subtitle: string;
  onEdit: () => void;
  onDelete: () => void;
}) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-3 py-3.5">
      <div className="min-w-0 space-y-1">
        <div className="flex flex-wrap items-center gap-2">
          <Badge variant="navy" className="font-mono text-[11px]">
            {badge}
          </Badge>
          <span className="font-display text-sm font-bold text-[#111B35]">
            {title}
          </span>
        </div>
        <p className="text-xs text-[#64748B]">{subtitle}</p>
      </div>

      <div className="flex items-center gap-1.5">
        <Button type="button" variant="outline" size="sm" onClick={onEdit}>
          <Pencil className="h-3.5 w-3.5" aria-hidden="true" />
          Edit
        </Button>
        <Button
          type="button"
          variant="ghost"
          size="sm"
          onClick={onDelete}
          aria-label={`Delete ${title}`}
          className="text-rose-600 hover:bg-rose-50 hover:text-rose-700"
        >
          <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
        </Button>
      </div>
    </div>
  );
}
