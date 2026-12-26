import { NextResponse } from "next/server";
import {
  enqueueBackgroundJob,
  listBackgroundJobs,
  type BackgroundJobType,
} from "@/lib/jobs/queue";

export async function GET() {
  const jobs = await listBackgroundJobs();
  return NextResponse.json({ jobs });
}

export async function POST(request: Request) {
  const body = (await request.json().catch(() => ({}))) as {
    jobType?: BackgroundJobType;
    payload?: Record<string, unknown>;
  };

  const allowedTypes: BackgroundJobType[] = [
    "pdf_extract",
    "ocr_fallback",
    "semantic_group",
    "generate_embeddings",
    "generate_answer",
  ];

  const jobType =
    body.jobType && allowedTypes.includes(body.jobType)
      ? body.jobType
      : "pdf_extract";

  const job = await enqueueBackgroundJob(jobType, body.payload ?? {});
  return NextResponse.json({ accepted: true, job }, { status: 202 });
}
