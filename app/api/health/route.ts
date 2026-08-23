import { NextResponse } from "next/server";
import { demoMode } from "@/lib/db";
import { integrationStatus } from "@/lib/integrations";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET() {
  const integrations = await integrationStatus();
  return NextResponse.json({
    ok: true,
    app: process.env.NEXT_PUBLIC_APP_NAME || "Lashmakers Academy",
    mode: demoMode ? "demo" : "production",
    vercel: !!process.env.VERCEL,
    deploymentUrl: process.env.VERCEL_URL ? `https://${process.env.VERCEL_URL}` : null,
    database: demoMode ? "demo" : !!(process.env.SUPABASE_URL && process.env.SUPABASE_SERVICE_ROLE_KEY),
    livekit: integrations.livekit,
    stripe: integrations.stripe,
    timestamp: new Date().toISOString(),
  });
}
