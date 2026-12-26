import { NextResponse } from "next/server";
import { getServerIntegrationStatus } from "@/lib/supabase/config";

export async function GET() {
  const status = getServerIntegrationStatus();

  return NextResponse.json({
    ok: true,
    service: "prepup-api",
    timestamp: new Date().toISOString(),
    integrations: status,
  });
}
