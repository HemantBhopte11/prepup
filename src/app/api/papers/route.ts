import { NextResponse } from "next/server";
import { PYQ_PAPERS } from "@/data/catalog";
import { enqueueBackgroundJob } from "@/lib/jobs/queue";
import { assertAdminAccess, sanitizeSearchQuery } from "@/lib/security/rbac";
import { createSupabaseServerClient } from "@/lib/supabase/server";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const subjectId = sanitizeSearchQuery(searchParams.get("subjectId"), 40) || undefined;
  const year = sanitizeSearchQuery(searchParams.get("year"), 8) || undefined;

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
  const access = await assertAdminAccess(request);
  if (!access.allowed) {
    return NextResponse.json(
      { error: access.reason ?? "Forbidden" },
      { status: access.status }
    );
  }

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

  const fileName = sanitizeSearchQuery(body.fileName, 120);
  const subjectId = sanitizeSearchQuery(body.subjectId, 40);

  if (!subjectId || !fileName) {
    return NextResponse.json(
      { error: "fileName and subjectId are required." },
      { status: 400 }
    );
  }

  const job = await enqueueBackgroundJob("pdf_extract", {
    fileName,
    universityId: sanitizeSearchQuery(body.universityId, 30) || "rgpv",
    branchId: sanitizeSearchQuery(body.branchId, 30) || "cse",
    semester: Number(body.semester) || 3,
    subjectId,
    year: Number(body.year) || 2025,
    session: body.session === "Nov/Dec" ? "Nov/Dec" : "May/June",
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
