import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { createAMDDetector } from "@/lib/amd-strategies";
import type { AMDStrategy } from "@/lib/twilio";

export async function POST(request: NextRequest) {
  try {
    const formData = await request.formData();
    const callId = request.nextUrl.searchParams.get("callId");

    if (!callId) {
      return NextResponse.json({ error: "Missing callId" }, { status: 400 });
    }

    const callStatus = formData.get("CallStatus") as string;
    const callSid = formData.get("CallSid") as string;
    const amdStatus = formData.get("AnsweringMachineDetectionStatus") as string | null;

    // Update call status
    const call = await prisma.call.findUnique({
      where: { id: callId },
    });

    if (!call) {
      return NextResponse.json({ error: "Call not found" }, { status: 404 });
    }

    let updateData: any = {
      callStatus: callStatus,
    };

    // Process AMD result if available (Twilio Native)
    if (amdStatus && call.amdStrategy === "twilio_native") {
      const detector = createAMDDetector("twilio_native");
      const amdResult = await detector.processCallback({
        AnsweringMachineDetectionStatus: amdStatus,
        CallStatus: callStatus,
      });

      updateData.amdResult = amdResult.result;
      updateData.amdConfidence = amdResult.confidence;
      updateData.amdDetectionTime = amdResult.detectionTime;

      // If machine detected, we should hang up
      if (amdResult.result === "machine") {
        // Hang up will be handled by Twilio based on configuration
        updateData.callStatus = "completed";
      }
    }

    await prisma.call.update({
      where: { id: callId },
      data: updateData,
    });

    return NextResponse.json({ success: true });
  } catch (error: any) {
    console.error("Status callback error:", error);
    return NextResponse.json(
      { error: error.message || "Callback processing failed" },
      { status: 500 }
    );
  }
}

