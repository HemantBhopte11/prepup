"use client";

import { useSyncExternalStore } from "react";
import type {
  StudentNote,
  StudentPersistedState,
  StudentProfile,
  StudentSnapshot,
} from "@/types/student";

const STATE_KEY = "prepup_student_state";
const BOOKMARKS_KEY = "prepup_bookmarked_questions";
const STUDENT_EVENT = "prepup-student-changed";
const BOOKMARK_EVENT = "prepup-bookmarks-changed";

const DEFAULT_PROFILE: StudentProfile = {
  name: "Aarav Sharma",
  email: "aarav.sharma@rgpv-student.edu",
  emailVerified: true,
  provider: "email",
  universityId: "rgpv",
  branchId: "cse",
  semester: 3,
  targetExamSession: "May/June 2025",
};

const DEFAULT_PERSISTED_STATE: StudentPersistedState = {
  signedIn: false,
  profile: DEFAULT_PROFILE,
  studiedQuestionIds: ["q-cs303-avl-rotations", "q-cs303-asymptotic"],
  recentSubjects: [
    { slug: "cs-303-data-structures", viewedAt: "2026-12-24T10:00:00.000Z" },
    { slug: "cs-302-discrete-structure", viewedAt: "2026-12-23T16:30:00.000Z" },
  ],
  recentQuestions: [
    { questionId: "q-cs303-avl-rotations", viewedAt: "2026-12-24T10:15:00.000Z" },
    { questionId: "q-cs303-infix-postfix", viewedAt: "2026-12-24T09:40:00.000Z" },
    { questionId: "q-cs303-dijkstra", viewedAt: "2026-12-23T18:20:00.000Z" },
  ],
  downloadedAnswers: [
    {
      questionId: "q-cs303-avl-rotations",
      downloadedAt: "2026-12-24T10:18:00.000Z",
    },
  ],
  notes: [
    {
      id: "note-avl-bf",
      title: "AVL Balance Factor Rule",
      content:
        "Remember BF = height(left) - height(right). Always verify LL/RR single rotations vs LR/RL double rotations in the first step.",
      subjectId: "cs-303",
      questionId: "q-cs303-avl-rotations",
      updatedAt: "2026-12-24T10:20:00.000Z",
    },
    {
      id: "note-dijkstra-neg",
      title: "Dijkstra Negative Edge Trap",
      content:
        "Always mention in 7-mark answers why Dijkstra fails with negative edges — finalized greedy distances cannot shrink later.",
      subjectId: "cs-303",
      questionId: "q-cs303-dijkstra",
      updatedAt: "2026-12-23T18:25:00.000Z",
    },
  ],
};

const SERVER_SNAPSHOT: StudentSnapshot = {
  ...DEFAULT_PERSISTED_STATE,
  bookmarkedQuestionIds: [],
};

let cachedStateRaw: string | null = null;
let cachedBookmarksRaw: string | null = null;
let cachedSnapshot: StudentSnapshot = SERVER_SNAPSHOT;

function readBookmarkIds(): string[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem(BOOKMARKS_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed)
      ? parsed.filter((x): x is string => typeof x === "string")
      : [];
  } catch {
    return [];
  }
}

function readPersistedState(): StudentPersistedState {
  if (typeof window === "undefined") return DEFAULT_PERSISTED_STATE;
  try {
    const raw = window.localStorage.getItem(STATE_KEY);
    if (!raw) return DEFAULT_PERSISTED_STATE;
    const parsed = JSON.parse(raw) as Partial<StudentPersistedState>;
    return {
      signedIn: Boolean(parsed.signedIn),
      profile: {
        ...DEFAULT_PROFILE,
        ...(parsed.profile ?? {}),
      },
      studiedQuestionIds: Array.isArray(parsed.studiedQuestionIds)
        ? parsed.studiedQuestionIds
        : DEFAULT_PERSISTED_STATE.studiedQuestionIds,
      recentSubjects: Array.isArray(parsed.recentSubjects)
        ? parsed.recentSubjects
        : DEFAULT_PERSISTED_STATE.recentSubjects,
      recentQuestions: Array.isArray(parsed.recentQuestions)
        ? parsed.recentQuestions
        : DEFAULT_PERSISTED_STATE.recentQuestions,
      downloadedAnswers: Array.isArray(parsed.downloadedAnswers)
        ? parsed.downloadedAnswers
        : DEFAULT_PERSISTED_STATE.downloadedAnswers,
      notes: Array.isArray(parsed.notes)
        ? parsed.notes
        : DEFAULT_PERSISTED_STATE.notes,
    };
  } catch {
    return DEFAULT_PERSISTED_STATE;
  }
}

function getClientSnapshot(): StudentSnapshot {
  if (typeof window === "undefined") return SERVER_SNAPSHOT;
  const rawState = window.localStorage.getItem(STATE_KEY);
  const rawBookmarks = window.localStorage.getItem(BOOKMARKS_KEY);

  if (
    cachedSnapshot !== SERVER_SNAPSHOT &&
    rawState === cachedStateRaw &&
    rawBookmarks === cachedBookmarksRaw
  ) {
    return cachedSnapshot;
  }

  cachedStateRaw = rawState;
  cachedBookmarksRaw = rawBookmarks;
  cachedSnapshot = {
    ...readPersistedState(),
    bookmarkedQuestionIds: readBookmarkIds(),
  };
  return cachedSnapshot;
}

function writePersistedState(next: StudentPersistedState) {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(STATE_KEY, JSON.stringify(next));
    window.dispatchEvent(new Event(STUDENT_EVENT));
  } catch {
    // Ignore storage quota errors cleanly
  }
}

function subscribe(callback: () => void): () => void {
  if (typeof window === "undefined") return () => {};
  window.addEventListener("storage", callback);
  window.addEventListener(STUDENT_EVENT, callback);
  window.addEventListener(BOOKMARK_EVENT, callback);
  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener(STUDENT_EVENT, callback);
    window.removeEventListener(BOOKMARK_EVENT, callback);
  };
}

export function useStudentState(): StudentSnapshot {
  return useSyncExternalStore(
    subscribe,
    getClientSnapshot,
    () => SERVER_SNAPSHOT
  );
}

export function signInStudent(params: {
  email: string;
  name?: string;
  provider?: "email" | "google";
}) {
  const current = readPersistedState();
  const cleanEmail = params.email.trim() || DEFAULT_PROFILE.email;
  const derivedName =
    params.name?.trim() ||
    (cleanEmail.split("@")[0] || "Student")
      .replace(/[._-]+/g, " ")
      .replace(/\b\w/g, (c) => c.toUpperCase());

  writePersistedState({
    ...current,
    signedIn: true,
    profile: {
      ...current.profile,
      name: derivedName,
      email: cleanEmail,
      provider: params.provider ?? "email",
      emailVerified: true,
    },
  });
}

export function signInDemoStudent() {
  const current = readPersistedState();
  writePersistedState({
    ...current,
    signedIn: true,
    profile: {
      ...DEFAULT_PROFILE,
      universityId: current.profile.universityId || "rgpv",
      branchId: current.profile.branchId || "cse",
      semester: current.profile.semester || 3,
    },
  });
}

export function signUpStudent(params: {
  name: string;
  email: string;
  universityId: string;
  branchId: string;
  semester: number;
}) {
  const current = readPersistedState();
  writePersistedState({
    ...current,
    signedIn: true,
    profile: {
      name: params.name.trim() || "PrepUp Student",
      email: params.email.trim(),
      emailVerified: false,
      provider: "email",
      universityId: params.universityId,
      branchId: params.branchId,
      semester: params.semester,
      targetExamSession: current.profile.targetExamSession,
    },
  });
}

export function verifyStudentEmail() {
  const current = readPersistedState();
  writePersistedState({
    ...current,
    profile: {
      ...current.profile,
      emailVerified: true,
    },
  });
}

export function signOutStudent() {
  const current = readPersistedState();
  writePersistedState({
    ...current,
    signedIn: false,
  });
}

export function updateStudentProfile(updates: Partial<StudentProfile>) {
  const current = readPersistedState();
  writePersistedState({
    ...current,
    profile: {
      ...current.profile,
      ...updates,
    },
  });
}

export function toggleStudiedQuestion(questionId: string) {
  const current = readPersistedState();
  const exists = current.studiedQuestionIds.includes(questionId);
  const studiedQuestionIds = exists
    ? current.studiedQuestionIds.filter((id) => id !== questionId)
    : [...current.studiedQuestionIds, questionId];

  writePersistedState({
    ...current,
    studiedQuestionIds,
  });
}

export function recordSubjectVisit(slug: string) {
  const current = readPersistedState();
  const now = new Date().toISOString();
  const filtered = current.recentSubjects.filter((item) => item.slug !== slug);
  writePersistedState({
    ...current,
    recentSubjects: [{ slug, viewedAt: now }, ...filtered].slice(0, 8),
  });
}

export function recordQuestionVisit(questionId: string) {
  const current = readPersistedState();
  const now = new Date().toISOString();
  const filtered = current.recentQuestions.filter(
    (item) => item.questionId !== questionId
  );
  writePersistedState({
    ...current,
    recentQuestions: [{ questionId, viewedAt: now }, ...filtered].slice(0, 20),
  });
}

export function recordDownloadedAnswer(questionId: string) {
  const current = readPersistedState();
  const now = new Date().toISOString();
  const filtered = current.downloadedAnswers.filter(
    (item) => item.questionId !== questionId
  );
  writePersistedState({
    ...current,
    downloadedAnswers: [{ questionId, downloadedAt: now }, ...filtered].slice(
      0,
      20
    ),
  });
}

export function addStudentNote(input: {
  title: string;
  content: string;
  subjectId?: string;
  questionId?: string;
}) {
  const current = readPersistedState();
  const newNote: StudentNote = {
    id: `note-${Date.now()}`,
    title: input.title.trim() || "Untitled Note",
    content: input.content.trim(),
    subjectId: input.subjectId || undefined,
    questionId: input.questionId || undefined,
    updatedAt: new Date().toISOString(),
  };

  writePersistedState({
    ...current,
    notes: [newNote, ...current.notes],
  });
}

export function updateStudentNote(
  id: string,
  updates: { title: string; content: string }
) {
  const current = readPersistedState();
  const now = new Date().toISOString();
  writePersistedState({
    ...current,
    notes: current.notes.map((n) =>
      n.id === id
        ? {
            ...n,
            title: updates.title.trim() || n.title,
            content: updates.content.trim(),
            updatedAt: now,
          }
        : n
    ),
  });
}

export function deleteStudentNote(id: string) {
  const current = readPersistedState();
  writePersistedState({
    ...current,
    notes: current.notes.filter((n) => n.id !== id),
  });
}

export function removeBookmark(questionId: string) {
  if (typeof window === "undefined") return;
  try {
    const next = readBookmarkIds().filter((id) => id !== questionId);
    window.localStorage.setItem(BOOKMARKS_KEY, JSON.stringify(next));
    window.dispatchEvent(new Event(BOOKMARK_EVENT));
  } catch {
    // Ignore storage errors
  }
}
