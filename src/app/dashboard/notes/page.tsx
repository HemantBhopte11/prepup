"use client";

import { useState } from "react";
import Link from "next/link";
import { NotebookPen, Pencil, Plus, Save, Trash2, X } from "lucide-react";
import { StudentPortalShell } from "@/components/student/student-portal-shell";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { MASTER_QUESTIONS, SUBJECTS } from "@/data/catalog";
import {
  addStudentNote,
  deleteStudentNote,
  updateStudentNote,
  useStudentState,
} from "@/lib/student-store";

export default function NotesPage() {
  const student = useStudentState();
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [subjectId, setSubjectId] = useState("cs-303");
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editTitle, setEditTitle] = useState("");
  const [editContent, setEditContent] = useState("");

  function handleCreate(event: React.FormEvent) {
    event.preventDefault();
    if (!title.trim() && !content.trim()) return;
    addStudentNote({ title, content, subjectId });
    setTitle("");
    setContent("");
  }

  function startEdit(noteId: string, curTitle: string, curContent: string) {
    setEditingId(noteId);
    setEditTitle(curTitle);
    setEditContent(curContent);
  }

  function handleSaveEdit(noteId: string) {
    updateStudentNote(noteId, { title: editTitle, content: editContent });
    setEditingId(null);
  }

  return (
    <StudentPortalShell>
      <div className="space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h1 className="font-display text-2xl font-extrabold text-[#111B35]">
              My Study Notes
            </h1>
            <p className="text-sm text-[#475569]">
              Capture quick formulas, reminders, and tricky exam nuances by
              subject.
            </p>
          </div>
          <Badge variant="indigo">
            <NotebookPen className="h-3.5 w-3.5" aria-hidden="true" />
            {student.notes.length} Notes
          </Badge>
        </div>

        {/* Create Note Form */}
        <Card>
          <CardHeader className="border-b border-[#F1F5F9]">
            <CardTitle className="flex items-center gap-2 text-base">
              <Plus className="h-4 w-4 text-[#4F46E5]" aria-hidden="true" />
              Add New Revision Note
            </CardTitle>
          </CardHeader>
          <CardContent className="pt-5">
            <form onSubmit={handleCreate} className="space-y-3.5">
              <div className="grid gap-3 sm:grid-cols-3">
                <div className="sm:col-span-2">
                  <Input
                    type="text"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    placeholder="Note title (e.g., Quick Sort Worst-Case Condition)"
                  />
                </div>
                <select
                  aria-label="Note subject"
                  value={subjectId}
                  onChange={(e) => setSubjectId(e.target.value)}
                  className="h-11 rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] px-3 text-sm font-medium text-[#111B35]"
                >
                  {SUBJECTS.map((s) => (
                    <option key={s.id} value={s.id}>
                      {s.code} · {s.name}
                    </option>
                  ))}
                </select>
              </div>

              <textarea
                rows={3}
                value={content}
                onChange={(e) => setContent(e.target.value)}
                placeholder="Write key formulas, edge cases, or diagram steps to remember before the exam..."
                className="w-full rounded-xl border border-[#E2E8F0] bg-white p-3.5 text-sm text-[#111B35] placeholder:text-[#94A3B8] focus:border-[#4F46E5] focus:outline-none focus:ring-3 focus:ring-[#4F46E5]/15"
              />

              <div className="flex justify-end">
                <Button type="submit" variant="primary" size="md">
                  <Save className="h-4 w-4" aria-hidden="true" />
                  Save Note
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>

        {/* Notes List */}
        {student.notes.length === 0 ? (
          <Card>
            <CardContent className="py-10 text-center text-sm text-[#64748B]">
              No notes saved yet. Add your first note above!
            </CardContent>
          </Card>
        ) : (
          <div className="grid gap-4 md:grid-cols-2">
            {student.notes.map((note) => {
              const sub = SUBJECTS.find((s) => s.id === note.subjectId);
              const linkedQ = note.questionId
                ? MASTER_QUESTIONS.find((q) => q.id === note.questionId)
                : undefined;
              const isEditing = editingId === note.id;

              return (
                <Card key={note.id} className="flex flex-col justify-between">
                  <CardContent className="space-y-3 p-5">
                    {isEditing ? (
                      <div className="space-y-3">
                        <Input
                          value={editTitle}
                          onChange={(e) => setEditTitle(e.target.value)}
                        />
                        <textarea
                          rows={4}
                          value={editContent}
                          onChange={(e) => setEditContent(e.target.value)}
                          className="w-full rounded-xl border border-[#E2E8F0] bg-white p-3 text-sm text-[#111B35]"
                        />
                        <div className="flex gap-2">
                          <Button
                            type="button"
                            variant="primary"
                            size="sm"
                            onClick={() => handleSaveEdit(note.id)}
                          >
                            Save
                          </Button>
                          <Button
                            type="button"
                            variant="outline"
                            size="sm"
                            onClick={() => setEditingId(null)}
                          >
                            <X className="h-3.5 w-3.5" aria-hidden="true" />
                            Cancel
                          </Button>
                        </div>
                      </div>
                    ) : (
                      <>
                        <div className="flex items-start justify-between gap-2">
                          <div className="flex flex-wrap items-center gap-1.5">
                            {sub && (
                              <Badge variant="navy" className="font-mono">
                                {sub.code}
                              </Badge>
                            )}
                            <span className="font-mono text-[11px] text-[#64748B]">
                              {note.updatedAt.slice(0, 10)}
                            </span>
                          </div>
                          <div className="flex items-center gap-1">
                            <button
                              type="button"
                              aria-label={`Edit ${note.title}`}
                              onClick={() =>
                                startEdit(note.id, note.title, note.content)
                              }
                              className="rounded-lg p-1.5 text-[#64748B] hover:bg-[#F1F5F9] hover:text-[#111B35]"
                            >
                              <Pencil className="h-3.5 w-3.5" aria-hidden="true" />
                            </button>
                            <button
                              type="button"
                              aria-label={`Delete ${note.title}`}
                              onClick={() => deleteStudentNote(note.id)}
                              className="rounded-lg p-1.5 text-[#64748B] hover:bg-rose-50 hover:text-rose-600"
                            >
                              <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                            </button>
                          </div>
                        </div>

                        <h2 className="font-display text-base font-bold text-[#111B35]">
                          {note.title}
                        </h2>
                        <p className="text-sm leading-relaxed text-[#475569]">
                          {note.content}
                        </p>

                        {linkedQ && (
                          <Link
                            href={`/questions/${linkedQ.id}`}
                            className="inline-block text-xs font-semibold text-[#4F46E5] hover:underline"
                          >
                            Linked Question: {linkedQ.topic} →
                          </Link>
                        )}
                      </>
                    )}
                  </CardContent>
                </Card>
              );
            })}
          </div>
        )}
      </div>
    </StudentPortalShell>
  );
}
