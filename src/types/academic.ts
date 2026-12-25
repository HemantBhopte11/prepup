export type PriorityLevel = "high" | "medium" | "standard";

export type AnswerLifecycleStatus =
  | "Draft"
  | "AI Generated"
  | "Under Review"
  | "Verified"
  | "Published";

export type DiagramKind =
  | "avl-rotations"
  | "bst-traversal"
  | "stack-queue"
  | "dijkstra-graph"
  | "linked-list"
  | "kmap-logic"
  | "dbms-normalization"
  | "divide-conquer";

export interface UniversitySummary {
  id: string;
  slug: string;
  shortName: string;
  fullName: string;
  location: string;
  state: string;
  schemeLabel: string;
  branchesCount: number;
  subjectsCount: number;
  papersIndexed: number;
  status: "Active" | "Expanding";
  overview: string;
  highlights: readonly string[];
}

export interface BranchItem {
  id: string;
  slug: string;
  universityId: string;
  code: string;
  name: string;
  shortName: string;
  semesters: readonly number[];
}

export interface SubjectItem {
  id: string;
  slug: string;
  universityId: string;
  branchId: string;
  semester: number;
  code: string;
  name: string;
  credits: number;
  totalPapersIndexed: number;
  overview: string;
  importantTopics: readonly string[];
}

export interface ChapterItem {
  id: string;
  slug: string;
  subjectId: string;
  number: number;
  title: string;
  overview: string;
  topics: readonly string[];
  highPriorityCount: number;
}

export interface QuestionVariation {
  year: string;
  session: string;
  marks: number;
  wording: string;
}

export interface AnswerSection {
  heading: string;
  body: string;
  bullets?: readonly string[];
  code?: string;
}

export interface MasterQuestionItem {
  id: string;
  subjectId: string;
  chapterId: string;
  topic: string;
  masterQuestion: string;
  marks: number;
  appearedInPapers: number;
  totalAvailablePapers: number;
  yearsAsked: readonly string[];
  priority: PriorityLevel;
  answerStatus: AnswerLifecycleStatus;
  variations: readonly QuestionVariation[];
  diagram?: {
    kind: DiagramKind;
    title: string;
    caption: string;
  };
  answerSummary: string;
  answerSections: readonly AnswerSection[];
  keyTakeaways: readonly string[];
}

export interface PyqPaperSection {
  name: string;
  instructions: string;
  questions: readonly {
    label: string;
    marks: number;
    text: string;
  }[];
}

export interface PyqPaperItem {
  id: string;
  universityId: string;
  branchId: string;
  semester: number;
  subjectId: string;
  subjectCode: string;
  subjectName: string;
  year: number;
  session: "May/June" | "Nov/Dec";
  examDateLabel: string;
  duration: string;
  maxMarks: number;
  questionCount: number;
  scheme: string;
  sections: readonly PyqPaperSection[];
}

export interface MasterQuestionPreview {
  id: string;
  subjectCode: string;
  chapter: string;
  masterQuestion: string;
  marks: number;
  appearedInPapers: number;
  totalAvailablePapers: number;
  yearsAsked: readonly string[];
  priority: PriorityLevel;
  answerStatus: AnswerLifecycleStatus;
}
