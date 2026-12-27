import { NextResponse } from "next/server";
import {
  enqueueBackgroundJob,
  listBackgroundJobs,
  type BackgroundJobType,
} from "@/lib/jobs/queue";
import { assertAdminAccess, isAllowedJobType } from "@/lib/security/rbac";

export async function GET(request: Request) {
  const access = await assertAdminAccess(request);
  if (!access.allowed) {
    return NextResponse.json(
      { error: access.reason ?? "Forbidden" },
      { status: access.status }
    );
  }

  const jobs = await listBackgroundJobs();
  return NextResponse.json({ jobs, accessMode: access.mode });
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
    jobType?: string;
    payload?: Record<string, unknown>;
  };

  if (body.jobType && !isAllowedJobType(body.jobType)) {
    return NextResponse.json(
      { error: "Unsupported background jobType." },
      { status: 400 }
    );
  }

  const jobType: BackgroundJobType =
    body.jobType && isAllowedJobType(body.jobType)
      ? (body.jobType as BackgroundJobType)
      : "pdf_extract";

  const job = await enqueueBackgroundJob(jobType, body.payload ?? {});
  return NextResponse.json({ accepted: true, job }, { status: 202 });
}
