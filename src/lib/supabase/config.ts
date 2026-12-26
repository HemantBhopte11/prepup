export interface BackendIntegrationStatus {
  supabaseConfigured: boolean;
  supabaseServiceConfigured: boolean;
  geminiConfigured: boolean;
  workerConfigured: boolean;
  workerUrl: string;
}

export function getPublicSupabaseEnv(): { url: string; anonKey: string } | null {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL?.trim();
  const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY?.trim();
  if (!url || !anonKey) return null;
  return { url, anonKey };
}

export function getServerIntegrationStatus(): BackendIntegrationStatus {
  const publicEnv = getPublicSupabaseEnv();
  const serviceRole = Boolean(process.env.SUPABASE_SERVICE_ROLE_KEY?.trim());
  const geminiKey = Boolean(
    process.env.GEMINI_API_KEY?.trim() || process.env.GOOGLE_API_KEY?.trim()
  );
  const workerUrl = process.env.PREPUP_WORKER_URL?.trim() || "http://127.0.0.1:8001";

  return {
    supabaseConfigured: Boolean(publicEnv),
    supabaseServiceConfigured: Boolean(publicEnv && serviceRole),
    geminiConfigured: geminiKey,
    workerConfigured: Boolean(process.env.PREPUP_WORKER_URL?.trim()),
    workerUrl,
  };
}
