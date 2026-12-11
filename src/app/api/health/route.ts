import { NextResponse } from "next/server";

export async function GET() {
  return NextResponse.json({
    ok: true,
    service: "subpulse-web",
    runtime: "nextjs-serverless",
    appStoreId: "6839481075",
    timestamp: new Date().toISOString(),
  });
}
