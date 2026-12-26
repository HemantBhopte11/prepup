import { NextResponse } from "next/server";
import { generateExamReadyAnswer } from "@/lib/gemini/service";

export async function POST(request: Request) {
  const body = (await request.json().catch(() => ({}))) as {
    subjectCode?: string;
    subjectName?: string;
    question?: string;
    marks?: number;
  };

  if (!body.question?.trim()) {
    return NextResponse.json(
      { error: "question text is required." },
      { status: 400 }
    );
  }

  const generated = await generateExamReadyAnswer({
    subjectCode: body.subjectCode || "CS-303",
    subjectName: body.subjectName || "Engineering Subject",
    question: body.question.trim(),
    marks: body.marks ?? 7,
  });

  return NextResponse.json(generated);
}
