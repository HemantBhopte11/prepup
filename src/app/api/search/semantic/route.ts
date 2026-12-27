import { NextResponse } from "next/server";
import { searchQuestionsNaturalLanguage } from "@/lib/ai-intelligence";
import { createQuestionEmbedding } from "@/lib/gemini/service";
import { sanitizeSearchQuery } from "@/lib/security/rbac";
import { createSupabaseAdminClient } from "@/lib/supabase/server";

export async function POST(request: Request) {
  const body = (await request.json().catch(() => ({}))) as {
    query?: string;
    subjectId?: string;
    limit?: number;
  };

  const query = sanitizeSearchQuery(body.query, 240);
  const rawSubject = sanitizeSearchQuery(body.subjectId, 40);
  const subjectId = rawSubject && rawSubject !== "ALL" ? rawSubject : undefined;
  const limit = Math.min(20, Math.max(1, Number(body.limit) || 8));

  const supabase = createSupabaseAdminClient();
  const embedding = query ? await createQuestionEmbedding(query, "RETRIEVAL_QUERY") : null;

  if (supabase && embedding) {
    const { data, error } = await supabase.rpc("match_master_questions", {
      query_embedding: embedding,
      match_threshold: 0.45,
      match_count: limit,
      filter_subject_id: subjectId ?? null,
    });

    if (!error && Array.isArray(data) && data.length > 0) {
      return NextResponse.json({
        source: "pgvector+gemini-embedding-001",
        results: data,
      });
    }
  }

  const fallback = searchQuestionsNaturalLanguage(query, subjectId).slice(
    0,
    limit
  );

  return NextResponse.json({
    source: "local-semantic-fallback",
    results: fallback.map((r) => ({
      id: r.question.id,
      subjectCode: r.subject?.code ?? r.question.subjectId,
      topic: r.question.topic,
      masterQuestion: r.question.masterQuestion,
      marks: r.question.marks,
      appearedInPapers: r.question.appearedInPapers,
      totalAvailablePapers: r.question.totalAvailablePapers,
      priority: r.question.priority,
      relevanceScore: r.relevanceScore,
      matchedSignals: r.matchedSignals,
    })),
  });
}
