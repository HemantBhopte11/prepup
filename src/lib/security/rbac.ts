import { getPublicSupabaseEnv } from "@/lib/supabase/config";
import { createSupabaseServerClient } from "@/lib/supabase/server";
export { isAllowedJobType, sanitizeSearchQuery } from "@/lib/security/sanitize";

export interface RbacCheckResult {
  allowed: boolean;
  status: 200 | 401 | 403;
  mode: "supabase-admin" | "worker-secret" | "local-demo";
  reason?: string;
}

/**
 * Enforces role-based admin access when Supabase is configured,
 * allowing worker-secret machine calls and local-demo mode when unconfigured.
 */
export async function assertAdminAccess(
  request: Request
): Promise<RbacCheckResult> {
  const workerSecret = process.env.PREPUP_WORKER_SECRET?.trim();
  const providedSecret = request.headers.get("x-admin-secret")?.trim();

  if (workerSecret && providedSecret && providedSecret === workerSecret) {
    return { allowed: true, status: 200, mode: "worker-secret" };
  }

  const supabaseEnv = getPublicSupabaseEnv();
  if (!supabaseEnv) {
    return { allowed: true, status: 200, mode: "local-demo" };
  }

  const supabase = await createSupabaseServerClient();
  if (!supabase) {
    return {
      allowed: false,
      status: 401,
      mode: "supabase-admin",
      reason: "Authentication client unavailable.",
    };
  }

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return {
      allowed: false,
      status: 401,
      mode: "supabase-admin",
      reason: "Authentication required for admin endpoints.",
    };
  }

  const { data: profile } = await supabase
    .from("student_profiles")
    .select("role")
    .eq("user_id", user.id)
    .single();

  if (profile?.role !== "admin") {
    return {
      allowed: false,
      status: 403,
      mode: "supabase-admin",
      reason: "Admin role required for this operation.",
    };
  }

  return { allowed: true, status: 200, mode: "supabase-admin" };
}
