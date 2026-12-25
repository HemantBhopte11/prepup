export interface StudentProfile {
  name: string;
  email: string;
  emailVerified: boolean;
  provider: "email" | "google";
  universityId: string;
  branchId: string;
  semester: number;
  targetExamSession: string;
}

export interface StudentNote {
  id: string;
  title: string;
  content: string;
  subjectId?: string;
  questionId?: string;
  updatedAt: string;
}

export interface ViewedSubjectEntry {
  slug: string;
  viewedAt: string;
}

export interface ViewedQuestionEntry {
  questionId: string;
  viewedAt: string;
}

export interface DownloadedAnswerEntry {
  questionId: string;
  downloadedAt: string;
}

export interface StudentPersistedState {
  signedIn: boolean;
  profile: StudentProfile;
  studiedQuestionIds: string[];
  recentSubjects: ViewedSubjectEntry[];
  recentQuestions: ViewedQuestionEntry[];
  downloadedAnswers: DownloadedAnswerEntry[];
  notes: StudentNote[];
}

export interface StudentSnapshot extends StudentPersistedState {
  bookmarkedQuestionIds: string[];
}
