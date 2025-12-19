import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { createAMDDetector } from "@/lib/amd-strategies";
import type { AMDStrategy } from "@/lib/twilio";
import { WebSocket } from "ws";

/**
 * Twilio Media Stream WebSocket handler
 * Processes real-time audio for HuggingFace and Gemini strategies
 */
export async function GET(request: NextRequest) {
  const callId = request.nextUrl.searchParams.get("callId");
  const strategy = request.nextUrl.searchParams.get("strategy") as AMDStrategy;

  if (!callId || !strategy) {
    return NextResponse.json({ error: "Missing parameters" }, { status: 400 });
  }

  // This endpoint returns TwiML that sets up the Media Stream
  const streamUrl = `${request.nextUrl.origin}/api/media-stream/ws?callId=${callId}&strategy=${strategy}`;

  const twiml = `<?xml version="1.0" encoding="UTF-8"?>
<Response>
  <Start>
    <Stream url="wss://${request.headers.get("host")}/api/media-stream/ws?callId=${callId}&strategy=${strategy}" />
  </Start>
  <Say>Hello, this is an automated call.</Say>
  <Pause length="10" />
</Response>`;

  return new NextResponse(twiml, {
    headers: {
      "Content-Type": "text/xml",
    },
  });
}

