"use client";

import { useSyncExternalStore } from "react";
import {
  BRANCHES,
  CHAPTERS,
  MASTER_QUESTIONS,
  PYQ_PAPERS,
  SUBJECTS,
  UNIVERSITIES,
} from "@/data/catalog";
import type { AnswerLifecycleStatus, PriorityLevel } from "@/types/academic";
import type {
  AdminBranch,
  AdminChapter,
  AdminManagedAnswer,
  AdminPaperUpload,
  AdminQuestionGroup,
  AdminScheme,
  AdminSemester,
  AdminStoreState,
  AdminSubject,
  AdminTopic,
  AdminUniversity,
  ExtractedQuestionDraft,
} from "@/types/admin";

const ADMIN_KEY = "prepup_admin_state_v1";
const ADMIN_EVENT = "prepup-admin-changed";

function buildInitialAdminState(): AdminStoreState {
  const universities: AdminUniversity[] = UNIVERSITIES.map((u) => ({
    id: u.id,
    shortName: u.shortName,
    fullName: u.fullName,
    location: u.location,
    status: u.status,
  }));

  const branches: AdminBranch[] = BRANCHES.map((b) => ({
    id: b.id,
    universityId: b.universityId,
    code: b.code,
    name: b.name,
    shortName: b.shortName,
  }));

  const schemes: AdminScheme[] = [
    {
      id: "scheme-rgpv-cbcs",
      universityId: "rgpv",
      name: "RGPV CBCS Grading System",
      effectiveYears: "2020–2025",
      gradingModel: "70 Theory + 30 Internal",
    },
    {
      id: "scheme-davv-cbcs",
      universityId: "davv",
      name: "IET-DAVV CBCS Scheme",
      effectiveYears: "2021–2025",
      gradingModel: "60 End-Sem + 40 Internal",
    },
  ];

  const semesters: AdminSemester[] = BRANCHES.flatMap((b) =>
    b.semesters.map((num) => ({
      id: `${b.id}-sem-${num}`,
      branchId: b.id,
      number: num,
      label: `Semester ${num}`,
    }))
  );

  const subjects: AdminSubject[] = SUBJECTS.map((s) => ({
    id: s.id,
    universityId: s.universityId,
    branchId: s.branchId,
    semester: s.semester,
    code: s.code,
    name: s.name,
    credits: s.credits,
  }));

  const chapters: AdminChapter[] = CHAPTERS.map((c) => ({
    id: c.id,
    subjectId: c.subjectId,
    number: c.number,
    title: c.title,
  }));

  const topics: AdminTopic[] = CHAPTERS.flatMap((c) =>
    c.topics.map((t, idx) => ({
      id: `${c.id}-t${idx + 1}`,
      chapterId: c.id,
      name: t,
    }))
  );

  const papers: AdminPaperUpload[] = PYQ_PAPERS.slice(0, 6).map((p, idx) => ({
    id: p.id,
    fileName: `${p.subjectCode}_${p.session.replace("/", "-")}_${p.year}.pdf`,
    universityId: p.universityId,
    branchId: p.branchId,
    semester: p.semester,
    subjectId: p.subjectId,
    year: p.year,
    session: p.session,
    status: idx === 0 ? "Extracted" : "Grouped",
    extractedText: p.sections
      .flatMap((s) => s.questions.map((q) => `${q.label} [${q.marks}M]: ${q.text}`))
      .join("\n"),
    uploadedAt: `2026-12-${20 + idx}T09:30:00.000Z`,
  }));

  // Seed pending & flagged raw questions awaiting grouping verification (Step 14)
  const extractedQuestions: ExtractedQuestionDraft[] = [
    {
      id: "ext-1",
      paperId: "rgpv-cs303-dec2024",
      subjectId: "cs-303",
      chapterId: "cs-303-u3",
      questionNumber: "Q3 (a)",
      rawWording:
        "Illustrate single and double height-balancing rotations in AVL trees when inserting keys 14, 17, 11, 7, 53, 4.",
      marks: 7,
      year: "2024",
      session: "Nov/Dec",
      similarityScore: 94,
      suggestedGroupId: "q-cs303-avl-rotations",
      status: "Saved to Queue",
    },
    {
      id: "ext-2",
      paperId: "rgpv-cs303-dec2024",
      subjectId: "cs-303",
      chapterId: "cs-303-u4",
      questionNumber: "Q4 (a)",
      rawWording:
        "Compare Dijkstra and Bellman-Ford single-source shortest path algorithms with edge relaxation trace.",
      marks: 7,
      year: "2024",
      session: "Nov/Dec",
      similarityScore: 67,
      suggestedGroupId: "q-cs303-dijkstra",
      status: "Flagged",
    },
    {
      id: "ext-3",
      paperId: "rgpv-cs303-may2024",
      subjectId: "cs-303",
      chapterId: "cs-303-u5",
      questionNumber: "Q4 (b)",
      rawWording:
        "Explain open addressing collision resolution with linear probing and quadratic probing examples.",
      marks: 7,
      year: "2024",
      session: "May/June",
      similarityScore: 89,
      suggestedGroupId: "q-cs303-hashing",
      status: "Saved to Queue",
    },
    {
      id: "ext-4",
      paperId: "rgpv-cs303-may2024",
      subjectId: "cs-303",
      chapterId: "cs-303-u3",
      questionNumber: "Q3 (b)",
      rawWording:
        "Define B-Tree of order m and construct a B-Tree of order 3 for keys 10, 20, 5, 6, 12, 30.",
      marks: 7,
      year: "2024",
      session: "May/June",
      similarityScore: 41,
      suggestedGroupId: null,
      status: "Flagged",
    },
  ];

  const questionGroups: AdminQuestionGroup[] = MASTER_QUESTIONS.slice(0, 8).map(
    (q, idx) => ({
      id: q.id,
      subjectId: q.subjectId,
      chapterId: q.chapterId,
      topic: q.topic,
      masterQuestion: q.masterQuestion,
      marks: q.marks,
      priority: q.priority,
      flaggedForReview: idx === 2,
      variations: [...q.variations],
    })
  );

  // Seed answers across all 5 workflow statuses: Draft -> AI Generated -> Under Review -> Verified -> Published
  const workflowCycle: AnswerLifecycleStatus[] = [
    "Published",
    "Verified",
    "Under Review",
    "AI Generated",
    "Draft",
    "Published",
    "Under Review",
    "AI Generated",
  ];

  const answers: AdminManagedAnswer[] = MASTER_QUESTIONS.slice(0, 8).map(
    (q, idx) => ({
      id: `ans-${q.id}`,
      groupId: q.id,
      subjectId: q.subjectId,
      masterQuestion: q.masterQuestion,
      status: workflowCycle[idx] ?? q.answerStatus,
      summary: q.answerSummary,
      body: q.answerSections
        .map(
          (s) =>
            `${s.heading}\n${s.body}${
              s.bullets ? "\n" + s.bullets.map((b) => `- ${b}`).join("\n") : ""
            }`
        )
        .join("\n\n"),
      diagramKind: q.diagram?.kind ?? "",
      table:
        idx === 0
          ? {
              headers: ["Rotation", "Imbalance Path", "Action"],
              rows: [
                ["LL", "Left → Left", "Single Right Rotate"],
                ["RR", "Right → Right", "Single Left Rotate"],
                ["LR", "Left → Right", "Left(child) + Right(Z)"],
                ["RL", "Right → Left", "Right(child) + Left(Z)"],
              ],
            }
          : undefined,
      references: [
        `RGPV ${q.subjectId.toUpperCase()} Syllabus`,
        "Horowitz & Sahni — Fundamentals of Data Structures",
      ],
      updatedAt: "2026-12-25T10:00:00.000Z",
    })
  );

  return {
    universities,
    branches,
    schemes,
    semesters,
    subjects,
    chapters,
    topics,
    papers,
    extractedQuestions,
    questionGroups,
    answers,
  };
}

const SERVER_ADMIN_SNAPSHOT: AdminStoreState = buildInitialAdminState();

let cachedRaw: string | null = null;
let cachedSnapshot: AdminStoreState = SERVER_ADMIN_SNAPSHOT;

function readAdminState(): AdminStoreState {
  if (typeof window === "undefined") return SERVER_ADMIN_SNAPSHOT;
  try {
    const raw = window.localStorage.getItem(ADMIN_KEY);
    if (!raw) return SERVER_ADMIN_SNAPSHOT;
    const parsed = JSON.parse(raw) as Partial<AdminStoreState>;
    return {
      universities: parsed.universities ?? SERVER_ADMIN_SNAPSHOT.universities,
      branches: parsed.branches ?? SERVER_ADMIN_SNAPSHOT.branches,
      schemes: parsed.schemes ?? SERVER_ADMIN_SNAPSHOT.schemes,
      semesters: parsed.semesters ?? SERVER_ADMIN_SNAPSHOT.semesters,
      subjects: parsed.subjects ?? SERVER_ADMIN_SNAPSHOT.subjects,
      chapters: parsed.chapters ?? SERVER_ADMIN_SNAPSHOT.chapters,
      topics: parsed.topics ?? SERVER_ADMIN_SNAPSHOT.topics,
      papers: parsed.papers ?? SERVER_ADMIN_SNAPSHOT.papers,
      extractedQuestions:
        parsed.extractedQuestions ?? SERVER_ADMIN_SNAPSHOT.extractedQuestions,
      questionGroups:
        parsed.questionGroups ?? SERVER_ADMIN_SNAPSHOT.questionGroups,
      answers: parsed.answers ?? SERVER_ADMIN_SNAPSHOT.answers,
    };
  } catch {
    return SERVER_ADMIN_SNAPSHOT;
  }
}

function getClientSnapshot(): AdminStoreState {
  if (typeof window === "undefined") return SERVER_ADMIN_SNAPSHOT;
  const raw = window.localStorage.getItem(ADMIN_KEY);
  if (cachedSnapshot !== SERVER_ADMIN_SNAPSHOT && raw === cachedRaw) {
    return cachedSnapshot;
  }
  cachedRaw = raw;
  cachedSnapshot = readAdminState();
  return cachedSnapshot;
}

function writeAdminState(next: AdminStoreState) {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(ADMIN_KEY, JSON.stringify(next));
    window.dispatchEvent(new Event(ADMIN_EVENT));
  } catch {
    // Ignore storage quota errors
  }
}

function subscribe(callback: () => void): () => void {
  if (typeof window === "undefined") return () => {};
  window.addEventListener("storage", callback);
  window.addEventListener(ADMIN_EVENT, callback);
  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener(ADMIN_EVENT, callback);
  };
}

export function useAdminState(): AdminStoreState {
  return useSyncExternalStore(
    subscribe,
    getClientSnapshot,
    () => SERVER_ADMIN_SNAPSHOT
  );
}

export function resetAdminDemoState() {
  writeAdminState(buildInitialAdminState());
}

/* ---------- Step 12: Generic Academic CRUD Mutations ---------- */

export function upsertUniversity(item: AdminUniversity) {
  const cur = readAdminState();
  const exists = cur.universities.some((u) => u.id === item.id);
  writeAdminState({
    ...cur,
    universities: exists
      ? cur.universities.map((u) => (u.id === item.id ? item : u))
      : [item, ...cur.universities],
  });
}

export function deleteUniversity(id: string) {
  const cur = readAdminState();
  writeAdminState({
    ...cur,
    universities: cur.universities.filter((u) => u.id !== id),
  });
}

export function upsertBranch(item: AdminBranch) {
  const cur = readAdminState();
  const exists = cur.branches.some((b) => b.id === item.id);
  writeAdminState({
    ...cur,
    branches: exists
      ? cur.branches.map((b) => (b.id === item.id ? item : b))
      : [item, ...cur.branches],
  });
}

export function deleteBranch(id: string) {
  const cur = readAdminState();
  writeAdminState({
    ...cur,
    branches: cur.branches.filter((b) => b.id !== id),
  });
}

export function upsertScheme(item: AdminScheme) {
  const cur = readAdminState();
  const exists = cur.schemes.some((s) => s.id === item.id);
  writeAdminState({
    ...cur,
    schemes: exists
      ? cur.schemes.map((s) => (s.id === item.id ? item : s))
      : [item, ...cur.schemes],
  });
}

export function deleteScheme(id: string) {
  const cur = readAdminState();
  writeAdminState({
    ...cur,
    schemes: cur.schemes.filter((s) => s.id !== id),
  });
}

export function upsertSemester(item: AdminSemester) {
  const cur = readAdminState();
  const exists = cur.semesters.some((s) => s.id === item.id);
  writeAdminState({
    ...cur,
    semesters: exists
      ? cur.semesters.map((s) => (s.id === item.id ? item : s))
      : [item, ...cur.semesters],
  });
}

export function deleteSemester(id: string) {
  const cur = readAdminState();
  writeAdminState({
    ...cur,
    semesters: cur.semesters.filter((s) => s.id !== id),
  });
}

export function upsertSubject(item: AdminSubject) {
  const cur = readAdminState();
  const exists = cur.subjects.some((s) => s.id === item.id);
  writeAdminState({
    ...cur,
    subjects: exists
      ? cur.subjects.map((s) => (s.id === item.id ? item : s))
      : [item, ...cur.subjects],
  });
}

export function deleteSubject(id: string) {
  const cur = readAdminState();
  writeAdminState({
    ...cur,
    subjects: cur.subjects.filter((s) => s.id !== id),
  });
}

export function upsertChapter(item: AdminChapter) {
  const cur = readAdminState();
  const exists = cur.chapters.some((c) => c.id === item.id);
  writeAdminState({
    ...cur,
    chapters: exists
      ? cur.chapters.map((c) => (c.id === item.id ? item : c))
      : [item, ...cur.chapters],
  });
}

export function deleteChapter(id: string) {
  const cur = readAdminState();
  writeAdminState({
    ...cur,
    chapters: cur.chapters.filter((c) => c.id !== id),
  });
}

export function upsertTopic(item: AdminTopic) {
  const cur = readAdminState();
  const exists = cur.topics.some((t) => t.id === item.id);
  writeAdminState({
    ...cur,
    topics: exists
      ? cur.topics.map((t) => (t.id === item.id ? item : t))
      : [item, ...cur.topics],
  });
}

export function deleteTopic(id: string) {
  const cur = readAdminState();
  writeAdminState({
    ...cur,
    topics: cur.topics.filter((t) => t.id !== id),
  });
}

/* ---------- Step 13: Paper Upload & PDF Extraction ---------- */

export function createPaperAndExtract(input: {
  fileName: string;
  universityId: string;
  branchId: string;
  semester: number;
  subjectId: string;
  year: number;
  session: "May/June" | "Nov/Dec";
  customRawText?: string;
}) {
  const cur = readAdminState();
  const subject = cur.subjects.find((s) => s.id === input.subjectId);
  const firstChapter = cur.chapters.find((c) => c.subjectId === input.subjectId);
  const paperId = `paper-${Date.now()}`;

  const defaultExtracted =
    input.customRawText?.trim() ||
    `Q1 (a) [7M]: Explain asymptotic notations and time-space tradeoffs for ${
      subject?.name ?? "the subject"
    }.\nQ2 (a) [7M]: Illustrate AVL tree rotations (LL, RR, LR, RL) with insertion example 15, 25, 35, 10.\nQ3 (b) [7M]: Compare sorting complexities and trace Quick Sort partitioning step-by-step.`;

  const lines = defaultExtracted
    .split(/\r?\n/)
    .map((l) => l.trim())
    .filter(Boolean);

  const newDrafts: ExtractedQuestionDraft[] = lines.map((line, idx) => {
    const cleanWording = line.replace(/^Q\d+[^:]*:\s*/i, "");
    const firstGroup = cur.questionGroups.find(
      (g) => g.subjectId === input.subjectId
    );
    return {
      id: `ext-${Date.now()}-${idx}`,
      paperId,
      subjectId: input.subjectId,
      chapterId: firstChapter?.id ?? "",
      questionNumber: `Q${idx + 1}`,
      rawWording: cleanWording,
      marks: 7,
      year: String(input.year),
      session: input.session,
      similarityScore: idx === 1 ? 91 : 64,
      suggestedGroupId: firstGroup?.id ?? null,
      status: "Pending Extraction Edit",
    };
  });

  const newPaper: AdminPaperUpload = {
    id: paperId,
    fileName: input.fileName || `${subject?.code ?? "PAPER"}_${input.year}.pdf`,
    universityId: input.universityId,
    branchId: input.branchId,
    semester: input.semester,
    subjectId: input.subjectId,
    year: input.year,
    session: input.session,
    status: "Extracted",
    extractedText: defaultExtracted,
    uploadedAt: new Date().toISOString(),
  };

  writeAdminState({
    ...cur,
    papers: [newPaper, ...cur.papers],
    extractedQuestions: [...newDrafts, ...cur.extractedQuestions],
  });

  return paperId;
}

export function updateExtractedDraft(
  id: string,
  updates: Partial<ExtractedQuestionDraft>
) {
  const cur = readAdminState();
  writeAdminState({
    ...cur,
    extractedQuestions: cur.extractedQuestions.map((q) =>
      q.id === id ? { ...q, ...updates } : q
    ),
  });
}

export function savePaperQuestionsToQueue(paperId: string) {
  const cur = readAdminState();
  writeAdminState({
    ...cur,
    extractedQuestions: cur.extractedQuestions.map((q) =>
      q.paperId === paperId && q.status === "Pending Extraction Edit"
        ? {
            ...q,
            status: q.similarityScore < 75 ? "Flagged" : "Saved to Queue",
          }
        : q
    ),
  });
}

/* ---------- Step 14: AI Grouping & Verification ---------- */

export function mergeExtractedIntoGroup(
  extractedId: string,
  targetGroupId: string
) {
  const cur = readAdminState();
  const ext = cur.extractedQuestions.find((q) => q.id === extractedId);
  if (!ext) return;

  const updatedGroups = cur.questionGroups.map((g) => {
    if (g.id !== targetGroupId) return g;
    return {
      ...g,
      variations: [
        ...g.variations,
        {
          year: ext.year,
          session: ext.session,
          marks: ext.marks,
          wording: ext.rawWording,
        },
      ],
    };
  });

  writeAdminState({
    ...cur,
    questionGroups: updatedGroups,
    extractedQuestions: cur.extractedQuestions.map((q) =>
      q.id === extractedId
        ? { ...q, status: "Grouped", suggestedGroupId: targetGroupId }
        : q
    ),
  });
}

export function createGroupFromExtracted(extractedId: string) {
  const cur = readAdminState();
  const ext = cur.extractedQuestions.find((q) => q.id === extractedId);
  if (!ext) return;

  const newGroupId = `grp-${Date.now()}`;
  const newGroup: AdminQuestionGroup = {
    id: newGroupId,
    subjectId: ext.subjectId,
    chapterId: ext.chapterId,
    topic: "New Master Topic",
    masterQuestion: ext.rawWording,
    marks: ext.marks,
    priority: "medium",
    flaggedForReview: false,
    variations: [
      {
        year: ext.year,
        session: ext.session,
        marks: ext.marks,
        wording: ext.rawWording,
      },
    ],
  };

  const newAnswer: AdminManagedAnswer = {
    id: `ans-${newGroupId}`,
    groupId: newGroupId,
    subjectId: ext.subjectId,
    masterQuestion: ext.rawWording,
    status: "Draft",
    summary: "",
    body: "",
    diagramKind: "",
    references: [],
    updatedAt: new Date().toISOString(),
  };

  writeAdminState({
    ...cur,
    questionGroups: [newGroup, ...cur.questionGroups],
    answers: [newAnswer, ...cur.answers],
    extractedQuestions: cur.extractedQuestions.map((q) =>
      q.id === extractedId
        ? { ...q, status: "Grouped", suggestedGroupId: newGroupId }
        : q
    ),
  });
}

export function separateVariationFromGroup(
  groupId: string,
  variationIndex: number
) {
  const cur = readAdminState();
  const sourceGroup = cur.questionGroups.find((g) => g.id === groupId);
  if (!sourceGroup || sourceGroup.variations.length <= 1) return;

  const targetVar = sourceGroup.variations[variationIndex];
  if (!targetVar) return;

  const newGroupId = `grp-sep-${Date.now()}`;
  const separatedGroup: AdminQuestionGroup = {
    id: newGroupId,
    subjectId: sourceGroup.subjectId,
    chapterId: sourceGroup.chapterId,
    topic: sourceGroup.topic,
    masterQuestion: targetVar.wording,
    marks: targetVar.marks,
    priority: "standard",
    flaggedForReview: true,
    variations: [targetVar],
  };

  writeAdminState({
    ...cur,
    questionGroups: [
      separatedGroup,
      ...cur.questionGroups.map((g) =>
        g.id === groupId
          ? {
              ...g,
              variations: g.variations.filter((_, i) => i !== variationIndex),
            }
          : g
      ),
    ],
  });
}

export function updateQuestionGroup(
  groupId: string,
  updates: {
    masterQuestion?: string;
    topic?: string;
    priority?: PriorityLevel;
    flaggedForReview?: boolean;
  }
) {
  const cur = readAdminState();
  writeAdminState({
    ...cur,
    questionGroups: cur.questionGroups.map((g) =>
      g.id === groupId ? { ...g, ...updates } : g
    ),
  });
}

export function toggleExtractedFlag(extractedId: string) {
  const cur = readAdminState();
  writeAdminState({
    ...cur,
    extractedQuestions: cur.extractedQuestions.map((q) => {
      if (q.id !== extractedId) return q;
      return {
        ...q,
        status: q.status === "Flagged" ? "Saved to Queue" : "Flagged",
      };
    }),
  });
}

/* ---------- Step 15: Answer Generation, Editing & Publishing ---------- */

export function generateAiAnswerForId(answerId: string) {
  const cur = readAdminState();
  const target = cur.answers.find((a) => a.id === answerId);
  if (!target) return;

  const now = new Date().toISOString();
  writeAdminState({
    ...cur,
    answers: cur.answers.map((a) =>
      a.id === answerId
        ? {
            ...a,
            status: "AI Generated",
            summary:
              a.summary ||
              `Structured exam-ready answer covering core definitions, step-by-step trace, and complexity tradeoffs for: ${a.masterQuestion}`,
            body:
              a.body ||
              `1. Definition & Core Concept\nState the formal principle clearly for full introductory marks.\n\n2. Working Steps / Algorithm\n- Initialize required data structures.\n- Execute core transitions with boundary checks.\n\n3. Time & Space Complexity\n- Analyze best, average, and worst cases explicitly.`,
            updatedAt: now,
          }
        : a
    ),
  });
}

export function updateManagedAnswer(
  answerId: string,
  updates: Partial<AdminManagedAnswer>
) {
  const cur = readAdminState();
  const now = new Date().toISOString();
  writeAdminState({
    ...cur,
    answers: cur.answers.map((a) =>
      a.id === answerId ? { ...a, ...updates, updatedAt: now } : a
    ),
  });
}
