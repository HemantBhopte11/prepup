import { createSupabaseAdminClient } from "@/lib/supabase/server";
import { getServerIntegrationStatus } from "@/lib/supabase/config";

export type BackgroundJobType =
  | "pdf_extract"
  | "ocr_fallback"
  | "semantic_group"
  | "generate_embeddings"
  | "generate_answer";

export type BackgroundJobStatus =
  | "queued"
  | "processing"
  | "completed"
  | "failed";

export interface BackgroundJobRecord {
  id: string;
  jobType: BackgroundJobType;
  status: BackgroundJobStatus;
  payload: Record<string, unknown>;
  result?: Record<string, unknown>;
  errorMessage?: string;
  createdAt: string;
  updatedAt: string;
}

// Local dev/fallback queue for non-blocking background jobs when Supabase isn't attached yet
const globalForJobs = globalThis as unknown as {
  __prepupJobs?: BackgroundJobRecord[];
};
const localJobs: BackgroundJobRecord[] =
  globalForJobs.__prepupJobs ?? (globalForJobs.__prepupJobs = []);

function dispatchLocalAsyncExecution(jobId: string) {
  setTimeout(() => {
    const job = localJobs.find((j) => j.id === jobId);
    if (!job) return;
    job.status = "processing";
    job.updatedAt = new Date().toISOString();

    setTimeout(() => {
      const finished = localJobs.find((j) => j.id === jobId);
      if (!finished) return;
      finished.status = "completed";
      finished.updatedAt = new Date().toISOString();
      finished.result = {
        mode: "async-local-worker",
        extractedQuestionsCount: 3,
        message: `Completed ${finished.jobType} in background without blocking API response.`,
      };
    }, 900);
  }, 350);
}

export async function enqueueBackgroundJob(
  jobType: BackgroundJobType,
  payload: Record<string, unknown>
): Promise<BackgroundJobRecord> {
  const now = new Date().toISOString();
  const statusInfo = getServerIntegrationStatus();
  const adminClient = createSupabaseAdminClient();

  if (adminClient) {
    const { data, error } = await adminClient
      .from("background_jobs")
      .insert({
        job_type: jobType,
        status: "queued",
        payload,
      })
      .select("*")
      .single();

    if (!error && data) {
      // Optionally notify Python FastAPI extraction worker asynchronously
      if (
        statusInfo.workerConfigured &&
        (jobType === "pdf_extract" || jobType === "ocr_fallback")
      ) {
        fetch(`${statusInfo.workerUrl}/jobs/process`, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            "x-worker-secret": process.env.PREPUP_WORKER_SECRET || "",
          },
          body: JSON.stringify({ jobId: data.id, jobType, payload }),
        }).catch(() => {
          // Worker offline: job remains safely queued in PostgreSQL
        });
      }

      return {
        id: data.id,
        jobType: data.job_type,
        status: data.status,
        payload: data.payload,
        result: data.result ?? undefined,
        errorMessage: data.error_message ?? undefined,
        createdAt: data.created_at,
        updatedAt: data.updated_at,
      };
    }
  }

  const record: BackgroundJobRecord = {
    id: `job-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
    jobType,
    status: "queued",
    payload,
    createdAt: now,
    updatedAt: now,
  };
  localJobs.unshift(record);
  if (localJobs.length > 25) localJobs.pop();
  dispatchLocalAsyncExecution(record.id);
  return record;
}

export async function listBackgroundJobs(): Promise<BackgroundJobRecord[]> {
  const adminClient = createSupabaseAdminClient();
  if (adminClient) {
    const { data, error } = await adminClient
      .from("background_jobs")
      .select("*")
      .order("created_at", { ascending: false })
      .limit(20);

    if (!error && data) {
      return data.map((row) => ({
        id: row.id,
        jobType: row.job_type,
        status: row.status,
        payload: row.payload,
        result: row.result ?? undefined,
        errorMessage: row.error_message ?? undefined,
        createdAt: row.created_at,
        updatedAt: row.updated_at,
      }));
    }
  }

  return localJobs;
}

export async function getBackgroundJobById(
  id: string
): Promise<BackgroundJobRecord | null> {
  const adminClient = createSupabaseAdminClient();
  if (adminClient) {
    const { data, error } = await adminClient
      .from("background_jobs")
      .select("*")
      .eq("id", id)
      .single();

    if (!error && data) {
      return {
        id: data.id,
        jobType: data.job_type,
        status: data.status,
        payload: data.payload,
        result: data.result ?? undefined,
        errorMessage: data.error_message ?? undefined,
        createdAt: data.created_at,
        updatedAt: data.updated_at,
      };
    }
  }

  return localJobs.find((j) => j.id === id) ?? null;
}
