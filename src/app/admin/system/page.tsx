"use client";

import { useCallback, useEffect, useState } from "react";
import {
  CheckCircle2,
  Cpu,
  Database,
  Play,
  RefreshCw,
  Search,
  Server,
  Sparkles,
} from "lucide-react";
import { AdminShell } from "@/components/admin/admin-shell";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import type { BackgroundJobRecord, BackgroundJobType } from "@/lib/jobs/queue";
import type { BackendIntegrationStatus } from "@/lib/supabase/config";

interface HealthResponse {
  ok: boolean;
  integrations: BackendIntegrationStatus;
}

export default function AdminSystemPage() {
  const [health, setHealth] = useState<HealthResponse | null>(null);
  const [jobs, setJobs] = useState<BackgroundJobRecord[]>([]);
  const [searchQuery, setSearchQuery] = useState(
    "AVL tree balance factor rotations"
  );
  const [searchSource, setSearchSource] = useState<string>("");
  const [searchCount, setSearchCount] = useState<number | null>(null);
  const [busy, setBusy] = useState(false);

  const loadStatus = useCallback(async () => {
    try {
      const [hRes, jRes] = await Promise.all([
        fetch("/api/health"),
        fetch("/api/jobs"),
      ]);
      if (hRes.ok) {
        setHealth((await hRes.json()) as HealthResponse);
      }
      if (jRes.ok) {
        const jData = (await jRes.json()) as { jobs: BackgroundJobRecord[] };
        setJobs(jData.jobs ?? []);
      }
    } catch {
      // Ignore transient network errors
    }
  }, []);

  useEffect(() => {
    let cancelled = false;
    Promise.all([fetch("/api/health"), fetch("/api/jobs")])
      .then(async ([hRes, jRes]) => {
        if (cancelled) return;
        if (hRes.ok) {
          setHealth((await hRes.json()) as HealthResponse);
        }
        if (jRes.ok) {
          const jData = (await jRes.json()) as { jobs: BackgroundJobRecord[] };
          setJobs(jData.jobs ?? []);
        }
      })
      .catch(() => {
        // Ignore transient network errors
      });
    return () => {
      cancelled = true;
    };
  }, []);

  async function triggerJob(jobType: BackgroundJobType) {
    setBusy(true);
    try {
      await fetch("/api/jobs", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          jobType,
          payload: {
            fileName: "CS-303_Dec-2024.pdf",
            subjectId: "cs-303",
          },
        }),
      });
      await loadStatus();
      window.setTimeout(() => void loadStatus(), 1500);
    } finally {
      setBusy(false);
    }
  }

  async function testSemanticSearch(event: React.FormEvent) {
    event.preventDefault();
    setBusy(true);
    try {
      const res = await fetch("/api/search/semantic", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ query: searchQuery }),
      });
      if (res.ok) {
        const data = (await res.json()) as {
          source: string;
          results: unknown[];
        };
        setSearchSource(data.source);
        setSearchCount(data.results.length);
      }
    } finally {
      setBusy(false);
    }
  }

  const integrations = health?.integrations;

  return (
    <AdminShell>
      <div className="space-y-8">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h1 className="font-display text-2xl font-extrabold text-[#111B35]">
              Backend Stack, APIs &amp; Background Jobs
            </h1>
            <p className="text-sm text-[#475569]">
              Monitor Supabase PostgreSQL/pgvector, Gemini AI SDK, Python
              PyMuPDF + PaddleOCR worker, and async background queues.
            </p>
          </div>
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={() => void loadStatus()}
          >
            <RefreshCw className="h-3.5 w-3.5" aria-hidden="true" />
            Refresh Status
          </Button>
        </div>

        {/* Stack Readiness Cards */}
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <StatusCard
            icon={Database}
            title="Supabase DB & Auth"
            ready={Boolean(integrations?.supabaseConfigured)}
            detail="PostgreSQL + pgvector + RLS"
          />
          <StatusCard
            icon={Server}
            title="Supabase Admin / Storage"
            ready={Boolean(integrations?.supabaseServiceConfigured)}
            detail="question-papers bucket & RPC"
          />
          <StatusCard
            icon={Sparkles}
            title="Gemini API (@google/genai)"
            ready={Boolean(integrations?.geminiConfigured)}
            detail="gemini-helium & embedding-001"
          />
          <StatusCard
            icon={Cpu}
            title="Python PyMuPDF Worker"
            ready={Boolean(integrations?.workerConfigured)}
            detail={integrations?.workerUrl ?? "http://127.0.0.1:8001"}
          />
        </div>

        {/* Non-blocking Background Job Queue */}
        <Card>
          <CardHeader className="border-b border-[#F1F5F9]">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <CardTitle className="text-base">
                Async Background Job Queue (`/api/jobs`)
              </CardTitle>
              <div className="flex flex-wrap gap-2">
                <Button
                  type="button"
                  variant="primary"
                  size="sm"
                  disabled={busy}
                  onClick={() => void triggerJob("pdf_extract")}
                >
                  <Play className="h-3.5 w-3.5" aria-hidden="true" />
                  Queue PDF Extract Job
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  disabled={busy}
                  onClick={() => void triggerJob("generate_embeddings")}
                >
                  Queue Embedding Sync
                </Button>
              </div>
            </div>
          </CardHeader>

          <CardContent className="divide-y divide-[#F1F5F9] pt-2">
            {jobs.length === 0 ? (
              <p className="py-6 text-sm text-[#64748B]">
                No background jobs enqueued in this session yet. Click &ldquo;Queue
                PDF Extract Job&rdquo; above to test non-blocking `202 Accepted`
                processing.
              </p>
            ) : (
              jobs.map((job) => (
                <div
                  key={job.id}
                  className="flex flex-wrap items-center justify-between gap-3 py-3.5"
                >
                  <div className="space-y-0.5">
                    <p className="font-mono text-xs font-bold text-[#111B35]">
                      {job.jobType} · {job.id}
                    </p>
                    <p className="text-xs text-[#64748B]">
                      Created {job.createdAt.slice(11, 19)} UTC
                    </p>
                  </div>
                  <Badge
                    variant={
                      job.status === "completed"
                        ? "success"
                        : job.status === "failed"
                          ? "priority-high"
                          : "indigo"
                    }
                  >
                    {job.status}
                  </Badge>
                </div>
              ))
            )}
          </CardContent>
        </Card>

        {/* Live Semantic Search API Probe */}
        <Card>
          <CardHeader className="border-b border-[#F1F5F9]">
            <CardTitle className="flex items-center gap-2 text-base">
              <Search className="h-4 w-4 text-[#4F46E5]" aria-hidden="true" />
              Test `/api/search/semantic` Endpoint (`pgvector` + Fallback)
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4 pt-5">
            <form
              onSubmit={testSemanticSearch}
              className="flex flex-col gap-2.5 sm:flex-row"
            >
              <Input
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Enter semantic query..."
              />
              <Button type="submit" variant="primary" disabled={busy}>
                Run API Query
              </Button>
            </form>
            {searchCount !== null && (
              <p className="inline-flex items-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50 px-3.5 py-2 text-xs font-semibold text-emerald-900">
                <CheckCircle2 className="h-4 w-4 text-emerald-700" aria-hidden="true" />
                Returned {searchCount} ranked matches via{" "}
                <code className="font-mono">{searchSource}</code>
              </p>
            )}
          </CardContent>
        </Card>
      </div>
    </AdminShell>
  );
}

function StatusCard({
  icon: Icon,
  title,
  ready,
  detail,
}: {
  icon: React.ComponentType<{ className?: string }>;
  title: string;
  ready: boolean;
  detail: string;
}) {
  return (
    <Card>
      <CardContent className="space-y-2.5 p-5">
        <div className="flex items-center justify-between">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#EEF2FF] text-[#4F46E5]">
            <Icon className="h-4 w-4" aria-hidden="true" />
          </div>
          <Badge variant={ready ? "success" : "warning"}>
            {ready ? "Configured" : "Local Fallback"}
          </Badge>
        </div>
        <h2 className="font-display text-sm font-bold text-[#111B35]">
          {title}
        </h2>
        <p className="truncate font-mono text-xs text-[#64748B]">{detail}</p>
      </CardContent>
    </Card>
  );
}
