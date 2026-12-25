"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  FileText,
  FileUp,
  Save,
  Sparkles,
} from "lucide-react";
import { AdminShell } from "@/components/admin/admin-shell";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import {
  createPaperAndExtract,
  savePaperQuestionsToQueue,
  updateExtractedDraft,
  useAdminState,
} from "@/lib/admin-store";

export default function AdminPapersPage() {
  const admin = useAdminState();

  const [universityId, setUniversityId] = useState("rgpv");
  const [branchId, setBranchId] = useState("cse");
  const [semester, setSemester] = useState(3);
  const [subjectId, setSubjectId] = useState("cs-303");
  const [year, setYear] = useState(2025);
  const [session, setSession] = useState<"May/June" | "Nov/Dec">("May/June");
  const [fileName, setFileName] = useState("CS-303_May-June_2025.pdf");
  const [customRawText, setCustomRawText] = useState("");
  const [selectedPaperId, setSelectedPaperId] = useState<string>(
    admin.papers[0]?.id ?? ""
  );
  const [savedBanner, setSavedBanner] = useState(false);

  const activePaper =
    admin.papers.find((p) => p.id === selectedPaperId) ?? admin.papers[0];

  const paperDrafts = useMemo(
    () =>
      activePaper
        ? admin.extractedQuestions.filter((q) => q.paperId === activePaper.id)
        : [],
    [admin.extractedQuestions, activePaper]
  );

  function handleFilePick(event: React.ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    if (file) {
      setFileName(file.name);
    }
  }

  function handleUploadAndExtract(event: React.FormEvent) {
    event.preventDefault();
    const newId = createPaperAndExtract({
      fileName,
      universityId,
      branchId,
      semester,
      subjectId,
      year,
      session,
      customRawText,
    });
    setSelectedPaperId(newId);
    setCustomRawText("");
    setSavedBanner(false);
  }

  function handleSaveQuestions() {
    if (!activePaper) return;
    savePaperQuestionsToQueue(activePaper.id);
    setSavedBanner(true);
    window.setTimeout(() => setSavedBanner(false), 2500);
  }

  return (
    <AdminShell>
      <div className="space-y-8">
        <div>
          <h1 className="font-display text-2xl font-extrabold text-[#111B35]">
            Question Paper Upload &amp; PDF Extraction
          </h1>
          <p className="text-sm text-[#475569]">
            Upload university PDFs, extract raw questions, fix OCR/parsing
            wording inline, and save to the grouping queue.
          </p>
        </div>

        {/* Upload & Extract Form */}
        <Card>
          <CardHeader className="border-b border-[#F1F5F9]">
            <CardTitle className="flex items-center gap-2 text-base">
              <FileUp className="h-4 w-4 text-[#4F46E5]" aria-hidden="true" />
              Upload Question Paper PDF
            </CardTitle>
          </CardHeader>
          <CardContent className="pt-6">
            <form onSubmit={handleUploadAndExtract} className="space-y-4">
              <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                <label className="space-y-1.5">
                  <span className="text-xs font-semibold text-[#111B35]">
                    University
                  </span>
                  <select
                    value={universityId}
                    onChange={(e) => setUniversityId(e.target.value)}
                    className="h-10 w-full rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] px-3 text-sm"
                  >
                    {admin.universities.map((u) => (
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
                    value={branchId}
                    onChange={(e) => setBranchId(e.target.value)}
                    className="h-10 w-full rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] px-3 text-sm"
                  >
                    {admin.branches.map((b) => (
                      <option key={b.id} value={b.id}>
                        {b.shortName} — {b.name}
                      </option>
                    ))}
                  </select>
                </label>

                <label className="space-y-1.5">
                  <span className="text-xs font-semibold text-[#111B35]">
                    Semester
                  </span>
                  <Input
                    type="number"
                    min={1}
                    max={8}
                    value={semester}
                    onChange={(e) => setSemester(Number(e.target.value) || 3)}
                  />
                </label>

                <label className="space-y-1.5">
                  <span className="text-xs font-semibold text-[#111B35]">
                    Subject
                  </span>
                  <select
                    value={subjectId}
                    onChange={(e) => setSubjectId(e.target.value)}
                    className="h-10 w-full rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] px-3 text-sm"
                  >
                    {admin.subjects.map((s) => (
                      <option key={s.id} value={s.id}>
                        {s.code} · {s.name}
                      </option>
                    ))}
                  </select>
                </label>
              </div>

              <div className="grid gap-3 sm:grid-cols-3">
                <label className="space-y-1.5">
                  <span className="text-xs font-semibold text-[#111B35]">
                    Exam Year
                  </span>
                  <Input
                    type="number"
                    min={2015}
                    max={2030}
                    value={year}
                    onChange={(e) => setYear(Number(e.target.value) || 2025)}
                  />
                </label>

                <label className="space-y-1.5">
                  <span className="text-xs font-semibold text-[#111B35]">
                    Exam Session
                  </span>
                  <select
                    value={session}
                    onChange={(e) =>
                      setSession(e.target.value as "May/June" | "Nov/Dec")
                    }
                    className="h-10 w-full rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] px-3 text-sm"
                  >
                    <option value="May/June">May/June</option>
                    <option value="Nov/Dec">Nov/Dec</option>
                  </select>
                </label>

                <label className="space-y-1.5">
                  <span className="text-xs font-semibold text-[#111B35]">
                    PDF File
                  </span>
                  <input
                    type="file"
                    accept=".pdf"
                    onChange={handleFilePick}
                    className="block w-full rounded-xl border border-dashed border-[#CBD5E1] bg-[#F8FAFC] px-3 py-2 text-xs text-[#475569] file:mr-2 file:rounded-lg file:border-0 file:bg-[#EEF2FF] file:px-2.5 file:py-1 file:font-semibold file:text-[#4338CA]"
                  />
                </label>
              </div>

              <label className="block space-y-1.5">
                <span className="text-xs font-semibold text-[#111B35]">
                  Optional Custom Raw Text (leave blank to run sample PyMuPDF
                  extraction on {fileName})
                </span>
                <textarea
                  rows={2}
                  value={customRawText}
                  onChange={(e) => setCustomRawText(e.target.value)}
                  placeholder="Optional: paste raw questions one per line to simulate PDF extraction..."
                  className="w-full rounded-xl border border-[#E2E8F0] bg-white p-3 text-xs text-[#111B35] placeholder:text-[#94A3B8]"
                />
              </label>

              <div className="flex flex-wrap items-center justify-between gap-3">
                <span className="font-mono text-xs text-[#64748B]">
                  Selected file: <strong>{fileName}</strong>
                </span>
                <Button type="submit" variant="primary" size="md">
                  <Sparkles className="h-4 w-4" aria-hidden="true" />
                  Extract Text &amp; Parse Questions
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>

        {/* Paper Switcher & Extracted Questions Editor */}
        <div className="grid gap-6 lg:grid-cols-12">
          {/* Uploaded Papers List */}
          <Card className="lg:col-span-4">
            <CardHeader className="border-b border-[#F1F5F9]">
              <CardTitle className="text-base">
                Uploaded Papers ({admin.papers.length})
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-2 pt-4">
              {admin.papers.map((p) => (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => setSelectedPaperId(p.id)}
                  className={`w-full rounded-xl border p-3 text-left transition-colors ${
                    activePaper?.id === p.id
                      ? "border-[#4F46E5] bg-[#EEF2FF]/65"
                      : "border-[#E2E8F0] bg-[#F8FAFC] hover:bg-white"
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="truncate font-mono text-xs font-bold text-[#111B35]">
                      {p.fileName}
                    </span>
                    <Badge variant={p.status === "Grouped" ? "success" : "indigo"}>
                      {p.status}
                    </Badge>
                  </div>
                  <p className="mt-1 text-xs text-[#64748B]">
                    {p.session} {p.year} · Sem {p.semester}
                  </p>
                </button>
              ))}
            </CardContent>
          </Card>

          {/* Extracted Text & Inline Question Editor */}
          <Card className="lg:col-span-8">
            <CardHeader className="border-b border-[#F1F5F9]">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <CardTitle className="flex items-center gap-2 text-base">
                  <FileText className="h-4 w-4 text-[#4F46E5]" aria-hidden="true" />
                  Extracted Questions ({paperDrafts.length})
                </CardTitle>
                <div className="flex items-center gap-2">
                  <Button
                    type="button"
                    variant="primary"
                    size="sm"
                    onClick={handleSaveQuestions}
                    disabled={paperDrafts.length === 0}
                  >
                    <Save className="h-3.5 w-3.5" aria-hidden="true" />
                    Save Questions
                  </Button>
                  <Button variant="outline" size="sm" asChild>
                    <Link href="/admin/grouping">
                      Go to Grouping
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </Link>
                  </Button>
                </div>
              </div>
            </CardHeader>

            <CardContent className="space-y-5 pt-5">
              {savedBanner && (
                <p className="inline-flex items-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50 px-3.5 py-2 text-xs font-semibold text-emerald-800">
                  <CheckCircle2 className="h-4 w-4 text-emerald-700" aria-hidden="true" />
                  Extracted questions saved to the AI Grouping &amp; Review queue!
                </p>
              )}

              {activePaper && (
                <div className="space-y-1.5">
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#64748B]">
                    Raw Extracted PDF Text
                  </p>
                  <pre className="max-h-36 overflow-y-auto whitespace-pre-wrap rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-3 font-mono text-[11px] text-[#334155]">
                    {activePaper.extractedText}
                  </pre>
                </div>
              )}

              {paperDrafts.length === 0 ? (
                <p className="rounded-xl border border-[#F1F5F9] bg-[#F8FAFC] p-4 text-sm text-[#64748B]">
                  All extracted questions for this paper are already consolidated
                  into master groups, or upload a new PDF above to edit fresh
                  extractions.
                </p>
              ) : (
                <div className="space-y-4">
                  {paperDrafts.map((draft) => (
                    <div
                      key={draft.id}
                      className="space-y-3 rounded-xl border border-[#E2E8F0] bg-white p-4"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div className="flex items-center gap-2">
                          <Badge variant="navy" className="font-mono">
                            {draft.questionNumber}
                          </Badge>
                          <Badge
                            variant={
                              draft.status === "Grouped"
                                ? "success"
                                : draft.status === "Flagged"
                                  ? "warning"
                                  : "indigo"
                            }
                          >
                            {draft.status}
                          </Badge>
                        </div>

                        <div className="flex items-center gap-2">
                          <label className="flex items-center gap-1.5 text-xs text-[#64748B]">
                            Marks:
                            <input
                              type="number"
                              min={1}
                              max={20}
                              value={draft.marks}
                              onChange={(e) =>
                                updateExtractedDraft(draft.id, {
                                  marks: Number(e.target.value) || 7,
                                })
                              }
                              className="h-8 w-14 rounded-lg border border-[#E2E8F0] px-2 font-mono text-xs text-[#111B35]"
                            />
                          </label>
                        </div>
                      </div>

                      <textarea
                        rows={2}
                        aria-label={`Edit extracted question ${draft.questionNumber}`}
                        value={draft.rawWording}
                        onChange={(e) =>
                          updateExtractedDraft(draft.id, {
                            rawWording: e.target.value,
                          })
                        }
                        className="w-full rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-3 text-sm text-[#111B35] focus:border-[#4F46E5] focus:bg-white focus:outline-none"
                      />
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </AdminShell>
  );
}
