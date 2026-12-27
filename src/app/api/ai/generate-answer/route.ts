import { NextResponse } from "next/server";
import { generateExamReadyAnswer } from "@/lib/gemini/service";
import { assertAdminAccess, sanitizeSearchQuery } from "@/lib/security/rbac";

export async function POST(request: Request) {
  const access = await assertAdminAccess(request);
  if (!access.allowed) {
    return NextResponse.json(
      { error: access.reason ?? "Forbidden" },
      { status: access.status }
    );
  }

  const body = (await request.json().catch(() => ({}))) as {
    subjectCode?: string;
    subjectName?: string;
    question?: string;
    marks?: number;
  };

  const question = sanitizeSearchQuery(body.question, 600);
  if (!question) {
    return NextResponse.json(
      { error: "question text is required." },
      { status: 400 }
    );
  }

  const generated = await generateExamReadyAnswer({
    subjectCode: sanitizeSearchQuery(body.subjectCode, 20) || "CS-303",
    subjectName:
      sanitizeSearchQuery(body.subjectName, 80) || "Engineering Subject",
    question,
    marks: Math.min(20, Math.max(1, Number(body.marks) || 7)),
  });

  return NextResponse.json(generated);
}
