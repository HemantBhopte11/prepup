import assert from "node:assert/strict";
import test from "node:test";
import {
  formatHistoricalFrequency,
  getChapterBySlug,
  getQuestionsBySubject,
  getSubjectBySlug,
  getUniversityBySlug,
} from "@/data/catalog";
import {
  buildChapterRevisionSummary,
  findRelatedQuestions,
  getPriorityBreakdown,
  getTopicCoverageGaps,
  getTopicFrequencyBreakdown,
  getYearDistribution,
  searchQuestionsNaturalLanguage,
} from "@/lib/ai-intelligence";
import {
  isAllowedJobType,
  sanitizeSearchQuery,
} from "@/lib/security/sanitize";

test("catalog resolves RGPV, CS-303 Data Structures, and Unit 3", () => {
  const rgpv = getUniversityBySlug("rgpv");
  assert.ok(rgpv, "RGPV should exist in catalog");
  assert.equal(rgpv.shortName, "RGPV");

  const cs303 = getSubjectBySlug("cs-303-data-structures");
  assert.ok(cs303, "CS-303 should exist");
  assert.equal(cs303.code, "CS-303");

  const unit3 = getChapterBySlug(cs303.id, "unit-3-trees-avl-heaps");
  assert.ok(unit3, "Unit 3 should exist under CS-303");
  assert.ok(getQuestionsBySubject(cs303.id).length >= 5);
});

test("historical frequency formatter reports past papers without probability wording", () => {
  const freq = formatHistoricalFrequency(4, 5);
  assert.equal(freq.pct, 80);
  assert.equal(freq.label, "4/5 papers (80% historical frequency)");
  assert.equal(freq.label.toLowerCase().includes("probability"), false);

  const zeroTotal = formatHistoricalFrequency(0, 0);
  assert.equal(zeroTotal.pct, 0);
});

test("natural-language search finds AVL rotations from conceptual phrasing", () => {
  const results = searchQuestionsNaturalLanguage(
    "how to balance a skewed binary tree using rotations"
  );
  assert.ok(results.length > 0);
  assert.equal(results[0]?.question.id, "q-cs303-avl-rotations");
});

test("related questions, analytics distributions, coverage gaps, and revision summaries work", () => {
  const related = findRelatedQuestions("q-cs303-avl-rotations", 3);
  assert.ok(related.length > 0);
  assert.ok(related.every((q) => q.id !== "q-cs303-avl-rotations"));

  const topicFreq = getTopicFrequencyBreakdown("cs-303");
  assert.ok(topicFreq.length > 0);
  assert.ok(topicFreq[0].frequencyPct >= topicFreq[topicFreq.length - 1].frequencyPct);

  const yearDist = getYearDistribution("cs-303");
  assert.equal(yearDist.length, 5);

  const tiers = getPriorityBreakdown("cs-303");
  assert.equal(tiers.length, 3);

  const gaps = getTopicCoverageGaps(["q-cs303-avl-rotations"], "cs-303");
  assert.ok(gaps.some((g) => g.coveragePct === 0));

  const summary = buildChapterRevisionSummary("cs-303-u3");
  assert.ok(summary);
  assert.equal(summary.subject.code, "CS-303");
});

test("security helpers sanitize control characters and validate job types", () => {
  assert.equal(sanitizeSearchQuery("  AVL\u0000Tree \n ", 50), "AVL Tree");
  assert.equal(sanitizeSearchQuery(12345), "");
  assert.equal(isAllowedJobType("pdf_extract"), true);
  assert.equal(isAllowedJobType("arbitrary_shell"), false);
});
