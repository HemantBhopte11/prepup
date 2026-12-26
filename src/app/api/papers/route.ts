import { NextResponse } from "next/server";
import { PYQ_PAPERS } from "@/data/catalog";
import { enqueueBackgroundJob } from "@/lib/jobs/queue";
import { createSupabaseServerClient } from "@/lib/supabase/server";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const subjectId = searchParams.get("subjectId") || undefined;
  const year = searchParams.get("year") || undefined;

  const supabase = await createSupabaseServerClient();
  if (supabase) {
    let query = supabase
      .from("question_papers")
      .select("*")
      .order("year", { ascending: false });
    if (subjectId) query = query.eq("subject_id", subjectId);
    if (year) query = query.eq("year", Number(year));

    const { data, error } = await query;
    if (!error && data) {
      return NextResponse.json({ source: "supabase", papers: data });
    }
  }

  const filtered = PYQ_PAPERS.filter((p) => {
    if (subjectId && p.subjectId !== subjectId) return false;
    if (year && String(p.year) !== year) return false;
    return true;
  });

  return NextResponse.json({ source: "local-catalog", papers: filtered });
}

export async function POST(request: Request) {
  const body = (await request.json().catch(() => ({}))) as {
    fileName?: string;
    universityId?: string;
    branchId?: string;
    semester?: number;
    subjectId?: string;
    year?: number;
    session?: "May/June" | "Nov/Dec";
    storagePath?: string;
  };

  if (!body.subjectId || !body.fileName) {
    return NextResponse.json(
      { error: "fileName and subjectId are required." },
      { status: 400 }
    );
  }

  // Enqueue non-blocking PyMuPDF / PaddleOCR extraction job
  const job = await enqueueBackgroundJob("pdf_extract", {
    fileName: body.fileName,
    universityId: body.universityId ?? "rgpv",
    branchId: body.branchId ?? "cse",
    semester: body.semester ?? 3,
    subjectId: body.subjectId,
    year: body.year ?? 2025,
    session: body.session ?? "May/June",
    storagePath: body.storagePath ?? null,
  });

  return NextResponse.json(
    {
      accepted: true,
      message: "PDF queued for background PyMuPDF extraction.",
      job,
    },
    { status: 202 }
  );
}
