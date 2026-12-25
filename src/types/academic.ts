export type PriorityLevel = "high" | "medium" | "standard";

export type AnswerLifecycleStatus =
  | "Draft"
  | "AI Generated"
  | "Under Review"
  | "Verified"
  | "Published";

export interface UniversitySummary {
  id: string;
  shortName: string;
  fullName: string;
  location: string;
  branchesCount: number;
  papersIndexed: number;
  status: "Active" | "Coming Soon";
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
