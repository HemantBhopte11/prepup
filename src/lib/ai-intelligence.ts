import {
  CHAPTERS,
  MASTER_QUESTIONS,
  PYQ_PAPERS,
  SUBJECTS,
  formatHistoricalFrequency,
} from "@/data/catalog";
import type {
  ChapterItem,
  MasterQuestionItem,
  PriorityLevel,
  SubjectItem,
} from "@/types/academic";

export interface TopicFrequencyRow {
  topic: string;
  subjectId: string;
  subjectCode: string;
  chapterId: string;
  chapterNumber: number;
  chapterSlug: string;
  subjectSlug: string;
  questionCount: number;
  appearedSum: number;
  totalPapersSum: number;
  frequencyPct: number;
  highestPriority: PriorityLevel;
}

export interface YearDistributionRow {
  year: string;
  paperCount: number;
  questionOccurrences: number;
  highPriorityHits: number;
  sessions: string[];
}

export interface PriorityBreakdownItem {
  priority: PriorityLevel;
  label: string;
  count: number;
  pct: number;
  rule: string;
}

export interface SemanticSearchResult {
  question: MasterQuestionItem;
  subject?: SubjectItem;
  chapter?: ChapterItem;
  relevanceScore: number;
  matchedSignals: string[];
}

export interface TopicCoverageGap {
  topic: string;
  subjectId: string;
  subjectCode: string;
  subjectSlug: string;
  chapterSlug: string;
  chapterNumber: number;
  totalQuestions: number;
  studiedQuestions: number;
  coveragePct: number;
  historicalFreqPct: number;
  recommendedQuestionId?: string;
}

export interface ChapterRevisionSummary {
  subject: SubjectItem;
  chapter: ChapterItem;
  totalQuestions: number;
  highPriorityQuestions: MasterQuestionItem[];
  coreConcepts: string[];
  examTips: string[];
}

const CONCEPT_EXPANSIONS: Record<string, readonly string[]> = {
  balance: ["avl", "rotation", "height", "ll", "rr", "lr", "rl", "bst"],
  tree: ["avl", "bst", "binary", "preorder", "inorder", "postorder", "traversal"],
  skewed: ["avl", "rotation", "worst", "quicksort", "balance"],
  shortest: ["dijkstra", "path", "graph", "relaxation", "negative", "weight"],
  graph: ["dijkstra", "spanning", "edge", "vertex", "shortest", "path"],
  stack: ["infix", "postfix", "expression", "lifo", "precedence", "operator"],
  expression: ["infix", "postfix", "stack", "conversion", "precedence"],
  queue: ["circular", "fifo", "overflow", "underflow", "modulo"],
  linked: ["doubly", "pointer", "prev", "next", "node", "insertion", "deletion"],
  sort: ["quicksort", "divide", "conquer", "pivot", "partition", "complexity"],
  fast: ["complexity", "big-o", "asymptotic", "quicksort", "hashing"],
  collision: ["hashing", "probing", "chaining", "bucket", "load"],
  complexity: ["asymptotic", "big-o", "omega", "theta", "recurrence", "time"],
  database: ["bcnf", "3nf", "normalization", "dependency", "fd", "lossless"],
  anomaly: ["bcnf", "3nf", "normalization", "superkey", "prime"],
  knapsack: ["dynamic", "programming", "greedy", "dp", "profit", "weight"],
  logic: ["k-map", "karnaugh", "boolean", "nand", "minimization", "lattice"],
  poset: ["hasse", "lattice", "divisibility", "lub", "glb"],
};

function tokenize(text: string): string[] {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, " ")
    .split(/\s+/)
    .filter((w) => w.length >= 2);
}

/**
 * Computes subject-scoped or global topic frequency metrics from indexed questions.
 */
export function getTopicFrequencyBreakdown(
  subjectId?: string
): TopicFrequencyRow[] {
  const questions = subjectId
    ? MASTER_QUESTIONS.filter((q) => q.subjectId === subjectId)
    : MASTER_QUESTIONS;

  const map = new Map<string, MasterQuestionItem[]>();
  for (const q of questions) {
    const key = `${q.subjectId}::${q.topic}`;
    const list = map.get(key) ?? [];
    list.push(q);
    map.set(key, list);
  }

  const rows: TopicFrequencyRow[] = [];
  for (const [, qs] of map) {
    const sample = qs[0];
    const sub = SUBJECTS.find((s) => s.id === sample.subjectId);
    const ch = CHAPTERS.find((c) => c.id === sample.chapterId);
    if (!sub || !ch) continue;

    const appearedSum = qs.reduce((sum, q) => sum + q.appearedInPapers, 0);
    const totalPapersSum = qs.reduce(
      (sum, q) => sum + q.totalAvailablePapers,
      0
    );
    const frequencyPct =
      totalPapersSum > 0 ? Math.round((appearedSum / totalPapersSum) * 100) : 0;

    const highestPriority: PriorityLevel = qs.some((q) => q.priority === "high")
      ? "high"
      : qs.some((q) => q.priority === "medium")
        ? "medium"
        : "standard";

    rows.push({
      topic: sample.topic,
      subjectId: sub.id,
      subjectCode: sub.code,
      chapterId: ch.id,
      chapterNumber: ch.number,
      chapterSlug: ch.slug,
      subjectSlug: sub.slug,
      questionCount: qs.length,
      appearedSum,
      totalPapersSum,
      frequencyPct,
      highestPriority,
    });
  }

  return rows.sort((a, b) => b.frequencyPct - a.frequencyPct);
}

/**
 * Aggregates year-wise distribution of indexed papers and question appearances.
 */
export function getYearDistribution(subjectId?: string): YearDistributionRow[] {
  const targetYears = ["2020", "2021", "2022", "2023", "2024"];
  const questions = subjectId
    ? MASTER_QUESTIONS.filter((q) => q.subjectId === subjectId)
    : MASTER_QUESTIONS;
  const papers = subjectId
    ? PYQ_PAPERS.filter((p) => p.subjectId === subjectId)
    : PYQ_PAPERS;

  return targetYears.map((yr) => {
    const matchingPapers = papers.filter((p) => String(p.year) === yr);
    const sessions = Array.from(new Set(matchingPapers.map((p) => p.session)));

    let questionOccurrences = 0;
    let highPriorityHits = 0;

    for (const q of questions) {
      const askedThisYear = q.yearsAsked.some((label) => label.includes(yr));
      if (askedThisYear) {
        questionOccurrences += 1;
        if (q.priority === "high") highPriorityHits += 1;
      }
    }

    return {
      year: yr,
      paperCount: matchingPapers.length,
      questionOccurrences,
      highPriorityHits,
      sessions,
    };
  });
}

/**
 * Summarizes priority tiers across a subject or the full catalog.
 */
export function getPriorityBreakdown(
  subjectId?: string
): PriorityBreakdownItem[] {
  const questions = subjectId
    ? MASTER_QUESTIONS.filter((q) => q.subjectId === subjectId)
    : MASTER_QUESTIONS;
  const total = questions.length || 1;

  const tiers: { priority: PriorityLevel; label: string; rule: string }[] = [
    {
      priority: "high",
      label: "High Priority",
      rule: "Appeared in ≥ 60% of indexed papers",
    },
    {
      priority: "medium",
      label: "Medium Priority",
      rule: "Appeared in 30%–59% of indexed papers",
    },
    {
      priority: "standard",
      label: "Core Concept",
      rule: "Foundational syllabus coverage (< 30%)",
    },
  ];

  return tiers.map((t) => {
    const count = questions.filter((q) => q.priority === t.priority).length;
    return {
      priority: t.priority,
      label: t.label,
      count,
      pct: Math.round((count / total) * 100),
      rule: t.rule,
    };
  });
}

/**
 * Natural-language semantic search using concept expansion + weighted scoring.
 */
export function searchQuestionsNaturalLanguage(
  query: string,
  subjectId?: string
): SemanticSearchResult[] {
  const rawTokens = tokenize(query);
  const expandedSet = new Set<string>(rawTokens);

  for (const tok of rawTokens) {
    const related = CONCEPT_EXPANSIONS[tok];
    if (related) {
      for (const r of related) expandedSet.add(r);
    }
  }

  const pool = subjectId
    ? MASTER_QUESTIONS.filter((q) => q.subjectId === subjectId)
    : MASTER_QUESTIONS;

  if (rawTokens.length === 0) {
    return pool
      .slice()
      .sort((a, b) => b.appearedInPapers - a.appearedInPapers)
      .map((q) => ({
        question: q,
        subject: SUBJECTS.find((s) => s.id === q.subjectId),
        chapter: CHAPTERS.find((c) => c.id === q.chapterId),
        relevanceScore: formatHistoricalFrequency(
          q.appearedInPapers,
          q.totalAvailablePapers
        ).pct,
        matchedSignals: ["High historical frequency"],
      }));
  }

  const results: SemanticSearchResult[] = [];

  for (const q of pool) {
    const sub = SUBJECTS.find((s) => s.id === q.subjectId);
    const ch = CHAPTERS.find((c) => c.id === q.chapterId);

    const haystackTitle = `${q.masterQuestion} ${q.topic}`.toLowerCase();
    const haystackBody = `${q.answerSummary} ${q.keyTakeaways.join(" ")} ${
      sub?.code ?? ""
    } ${sub?.name ?? ""} ${ch?.title ?? ""}`.toLowerCase();

    let score = 0;
    const signals = new Set<string>();

    for (const tok of rawTokens) {
      if (haystackTitle.includes(tok)) {
        score += 30;
        signals.add(`Direct match: "${tok}"`);
      } else if (haystackBody.includes(tok)) {
        score += 18;
        signals.add(`Answer context: "${tok}"`);
      }
    }

    for (const concept of expandedSet) {
      if (rawTokens.includes(concept)) continue;
      if (haystackTitle.includes(concept)) {
        score += 14;
        signals.add(`Related concept: ${concept}`);
      } else if (haystackBody.includes(concept)) {
        score += 8;
        signals.add(`Semantic cue: ${concept}`);
      }
    }

    if (score > 0) {
      const normalized = Math.min(99, Math.max(25, score));
      results.push({
        question: q,
        subject: sub,
        chapter: ch,
        relevanceScore: normalized,
        matchedSignals: Array.from(signals).slice(0, 3),
      });
    }
  }

  return results.sort((a, b) => b.relevanceScore - a.relevanceScore);
}

/**
 * Finds related Master Questions for a given question using chapter, subject, and token overlap.
 */
export function findRelatedQuestions(
  questionId: string,
  limit = 3
): MasterQuestionItem[] {
  const source = MASTER_QUESTIONS.find((q) => q.id === questionId);
  if (!source) return [];

  const sourceTokens = new Set(
    tokenize(`${source.masterQuestion} ${source.topic} ${source.answerSummary}`)
  );

  return MASTER_QUESTIONS.filter((q) => q.id !== questionId)
    .map((candidate) => {
      let score = 0;
      if (candidate.subjectId === source.subjectId) score += 25;
      if (candidate.chapterId === source.chapterId) score += 30;

      const candTokens = tokenize(
        `${candidate.masterQuestion} ${candidate.topic} ${candidate.answerSummary}`
      );
      for (const t of candTokens) {
        if (sourceTokens.has(t)) score += 6;
      }

      return { question: candidate, score };
    })
    .filter((entry) => entry.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, limit)
    .map((entry) => entry.question);
}

/**
 * Identifies syllabus topics with low preparation coverage based on studied question IDs.
 */
export function getTopicCoverageGaps(
  studiedQuestionIds: readonly string[],
  subjectId?: string
): TopicCoverageGap[] {
  const studiedSet = new Set(studiedQuestionIds);
  const chapters = subjectId
    ? CHAPTERS.filter((c) => c.subjectId === subjectId)
    : CHAPTERS;

  const gaps: TopicCoverageGap[] = [];

  for (const ch of chapters) {
    const sub = SUBJECTS.find((s) => s.id === ch.subjectId);
    if (!sub) continue;

    for (const topic of ch.topics) {
      const topicQs = MASTER_QUESTIONS.filter(
        (q) => q.chapterId === ch.id && q.topic === topic
      );
      if (topicQs.length === 0) continue;

      const studiedCount = topicQs.filter((q) => studiedSet.has(q.id)).length;
      const coveragePct = Math.round((studiedCount / topicQs.length) * 100);
      const historicalFreqPct = Math.round(
        topicQs.reduce(
          (sum, q) =>
            sum +
            formatHistoricalFrequency(q.appearedInPapers, q.totalAvailablePapers)
              .pct,
          0
        ) / topicQs.length
      );

      const firstUnstudied = topicQs.find((q) => !studiedSet.has(q.id));

      gaps.push({
        topic,
        subjectId: sub.id,
        subjectCode: sub.code,
        subjectSlug: sub.slug,
        chapterSlug: ch.slug,
        chapterNumber: ch.number,
        totalQuestions: topicQs.length,
        studiedQuestions: studiedCount,
        coveragePct,
        historicalFreqPct,
        recommendedQuestionId: firstUnstudied?.id ?? topicQs[0]?.id,
      });
    }
  }

  return gaps.sort((a, b) => {
    if (a.coveragePct !== b.coveragePct) return a.coveragePct - b.coveragePct;
    return b.historicalFreqPct - a.historicalFreqPct;
  });
}

/**
 * Compiles a structured chapter revision summary from indexed chapter questions and takeaways.
 */
export function buildChapterRevisionSummary(
  chapterId: string
): ChapterRevisionSummary | null {
  const chapter = CHAPTERS.find((c) => c.id === chapterId);
  if (!chapter) return null;

  const subject = SUBJECTS.find((s) => s.id === chapter.subjectId);
  if (!subject) return null;

  const questions = MASTER_QUESTIONS.filter((q) => q.chapterId === chapter.id);
  const highPriorityQuestions = questions
    .slice()
    .sort((a, b) => b.appearedInPapers - a.appearedInPapers);

  const coreConcepts = questions.map((q) => `${q.topic}: ${q.answerSummary}`);
  const examTips = questions.flatMap((q) => q.keyTakeaways).slice(0, 6);

  return {
    subject,
    chapter,
    totalQuestions: questions.length,
    highPriorityQuestions,
    coreConcepts,
    examTips,
  };
}
