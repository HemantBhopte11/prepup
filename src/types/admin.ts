import type {
  AnswerLifecycleStatus,
  DiagramKind,
  PriorityLevel,
  QuestionVariation,
} from "@/types/academic";

export interface AdminUniversity {
  id: string;
  shortName: string;
  fullName: string;
  location: string;
  status: "Active" | "Expanding";
}

export interface AdminBranch {
  id: string;
  universityId: string;
  code: string;
  name: string;
  shortName: string;
}

export interface AdminScheme {
  id: string;
  universityId: string;
  name: string;
  effectiveYears: string;
  gradingModel: string;
}

export interface AdminSemester {
  id: string;
  branchId: string;
  number: number;
  label: string;
}

export interface AdminSubject {
  id: string;
  universityId: string;
  branchId: string;
  semester: number;
  code: string;
  name: string;
  credits: number;
}

export interface AdminChapter {
  id: string;
  subjectId: string;
  number: number;
  title: string;
}

export interface AdminTopic {
  id: string;
  chapterId: string;
  name: string;
}

export type PaperProcessingStatus =
  | "Queued"
  | "Extracting Text"
  | "Extracted"
  | "Grouped";

export interface AdminPaperUpload {
  id: string;
  fileName: string;
  universityId: string;
  branchId: string;
  semester: number;
  subjectId: string;
  year: number;
  session: "May/June" | "Nov/Dec";
  status: PaperProcessingStatus;
  extractedText: string;
  uploadedAt: string;
}

export interface ExtractedQuestionDraft {
  id: string;
  paperId: string;
  subjectId: string;
  chapterId: string;
  questionNumber: string;
  rawWording: string;
  marks: number;
  year: string;
  session: string;
  similarityScore: number;
  suggestedGroupId: string | null;
  status: "Pending Extraction Edit" | "Saved to Queue" | "Grouped" | "Flagged";
}

export interface AdminQuestionGroup {
  id: string;
  subjectId: string;
  chapterId: string;
  topic: string;
  masterQuestion: string;
  marks: number;
  priority: PriorityLevel;
  flaggedForReview: boolean;
  variations: QuestionVariation[];
}

export interface AnswerTableBlock {
  headers: string[];
  rows: string[][];
}

export interface AdminManagedAnswer {
  id: string;
  groupId: string;
  subjectId: string;
  masterQuestion: string;
  status: AnswerLifecycleStatus;
  summary: string;
  body: string;
  diagramKind: DiagramKind | "";
  table?: AnswerTableBlock;
  references: string[];
  updatedAt: string;
}

export interface AdminStoreState {
  universities: AdminUniversity[];
  branches: AdminBranch[];
  schemes: AdminScheme[];
  semesters: AdminSemester[];
  subjects: AdminSubject[];
  chapters: AdminChapter[];
  topics: AdminTopic[];
  papers: AdminPaperUpload[];
  extractedQuestions: ExtractedQuestionDraft[];
  questionGroups: AdminQuestionGroup[];
  answers: AdminManagedAnswer[];
}
