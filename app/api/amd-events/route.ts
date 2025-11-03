import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { createAMDDetector } from "@/lib/amd-strategies";

/**
 * Jambonz AMD Events Webhook
 * Handles AMD detection results from Jambonz
 */
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const callId = body.callId || body.call_id;

    if (!callId) {
      return NextResponse.json({ error: "Missing callId" }, { status: 400 });
    }

    const call = await prisma.call.findUnique({
      where: { id: callId },
    });

    if (!call) {
      return NextResponse.json({ error: "Call not found" }, { status: 404 });
    }

    // Process Jambonz AMD result
    const detector = createAMDDetector("jambonz");
    const amdResult = await detector.processCallback({
      amd_result: body.amd_result || body.amdResult,
      amd_confidence: body.amd_confidence || body.amdConfidence,
    });

    // Update call with AMD result
    await prisma.call.update({
      where: { id: callId },
      data: {
        amdResult: amdResult.result,
        amdConfidence: amdResult.confidence,
        amdDetectionTime: amdResult.detectionTime,
        callStatus: amdResult.result === "machine" ? "completed" : "answered",
      },
    });

    // Return TwiML response based on AMD result
    if (amdResult.result === "machine") {
      // Hang up if machine detected
      const twiml = `<?xml version="1.0" encoding="UTF-8"?>
<Response>
  <Say>Voicemail detected. Ending call.</Say>
  <Hangup />
</Response>`;
      return new NextResponse(twiml, {
        headers: { "Content-Type": "text/xml" },
      });
    } else {
      // Connect to agent if human detected
      const twiml = `<?xml version="1.0" encoding="UTF-8"?>
<Response>
  <Say>Connecting you now.</Say>
  <Dial>
    <Client>agent</Client>
  </Dial>
</Response>`;
      return new NextResponse(twiml, {
        headers: { "Content-Type": "text/xml" },
      });
    }
  } catch (error: any) {
    console.error("AMD event error:", error);
    return NextResponse.json(
      { error: error.message || "Failed to process AMD event" },
      { status: 500 }
    );
  }
}

