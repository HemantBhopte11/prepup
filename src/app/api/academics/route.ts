import { NextResponse } from "next/server";
import {
  BRANCHES,
  CHAPTERS,
  SUBJECTS,
  UNIVERSITIES,
} from "@/data/catalog";
import { createSupabaseServerClient } from "@/lib/supabase/server";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const universityId = searchParams.get("universityId") || undefined;
  const branchId = searchParams.get("branchId") || undefined;
  const semesterParam = searchParams.get("semester");
  const semester = semesterParam ? Number(semesterParam) : undefined;

  const supabase = await createSupabaseServerClient();

  if (supabase) {
    let subjectsQuery = supabase.from("subjects").select("*");
    if (universityId) subjectsQuery = subjectsQuery.eq("university_id", universityId);
    if (branchId) subjectsQuery = subjectsQuery.eq("branch_id", branchId);
    if (semester && Number.isFinite(semester)) {
      subjectsQuery = subjectsQuery.eq("semester", semester);
    }

    const [uniRes, branchRes, subRes] = await Promise.all([
      supabase.from("universities").select("*"),
      supabase.from("branches").select("*"),
      subjectsQuery,
    ]);

    if (!uniRes.error && !branchRes.error && !subRes.error) {
      return NextResponse.json({
        source: "supabase",
        universities: uniRes.data,
        branches: branchRes.data,
        subjects: subRes.data,
      });
    }
  }

  const subjects = SUBJECTS.filter((s) => {
    if (universityId && s.universityId !== universityId) return false;
    if (branchId && s.branchId !== branchId) return false;
    if (semester && Number.isFinite(semester) && s.semester !== semester) {
      return false;
    }
    return true;
  });

  return NextResponse.json({
    source: "local-catalog",
    universities: UNIVERSITIES,
    branches: universityId
      ? BRANCHES.filter((b) => b.universityId === universityId)
      : BRANCHES,
    subjects,
    chaptersCount: CHAPTERS.length,
  });
}
