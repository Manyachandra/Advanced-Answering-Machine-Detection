import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { twilioClient } from "@/lib/twilio";
import { prisma } from "@/lib/prisma";
import { auth } from "@/lib/auth";
import { dialRateLimiter } from "@/lib/rate-limit";
import { dialRequestSchema } from "@/lib/validations";
import type { AMDStrategy } from "@/lib/twilio";

export async function POST(request: NextRequest) {
  try {
    const session = await auth.api.getSession({ headers: request.headers });
    
    if (!session?.user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    // Rate limiting
    const identifier = session.user.id;
    const { success } = await dialRateLimiter.limit(identifier);
    if (!success) {
      return NextResponse.json(
        { error: "Rate limit exceeded. Please try again later." },
        { status: 429 }
      );
    }

    const body = await request.json();
    const { targetNumber, amdStrategy } = dialRequestSchema.parse(body);

    // Create call record in database
    const call = await prisma.call.create({
      data: {
        userId: session.user.id,
        targetNumber,
        amdStrategy: amdStrategy as AMDStrategy,
        callStatus: "initiated",
      },
    });

    // Determine webhook URLs based on strategy
    const baseUrl = process.env.BETTER_AUTH_URL || process.env.NEXT_PUBLIC_BETTER_AUTH_URL || "http://localhost:3000";
    const statusCallback = `${baseUrl}/api/callbacks/status?callId=${call.id}`;
    const mediaStreamUrl = `${baseUrl}/api/media-stream?callId=${call.id}&strategy=${amdStrategy}`;

    let twilioCall;

    if (amdStrategy === "twilio_native") {
      // Twilio Native AMD
      twilioCall = await twilioClient.calls.create({
        to: targetNumber,
        from: process.env.TWILIO_PHONE_NUMBER!,
        machineDetection: "Enable",
        machineDetectionTimeout: 10,
        machineDetectionSpeechThreshold: 1000,
        machineDetectionSpeechEndThreshold: 500,
        machineDetectionSilenceTimeout: 3000,
        statusCallback: statusCallback,
        statusCallbackEvent: ["initiated", "ringing", "answered", "completed"],
        statusCallbackMethod: "POST",
        url: mediaStreamUrl, // Media stream for real-time processing
        record: false,
      });
    } else if (amdStrategy === "jambonz") {
      // Jambonz AMD - use Jambonz webhook
      twilioCall = await twilioClient.calls.create({
        to: targetNumber,
        from: process.env.TWILIO_PHONE_NUMBER!,
        url: `${baseUrl}/api/jambonz/dial?callId=${call.id}`,
        statusCallback: statusCallback,
        statusCallbackEvent: ["initiated", "ringing", "answered", "completed"],
        statusCallbackMethod: "POST",
      });
    } else {
      // HuggingFace or Gemini - use Media Streams
      twilioCall = await twilioClient.calls.create({
        to: targetNumber,
        from: process.env.TWILIO_PHONE_NUMBER!,
        url: mediaStreamUrl,
        statusCallback: statusCallback,
        statusCallbackEvent: ["initiated", "ringing", "answered", "completed"],
        statusCallbackMethod: "POST",
        record: false,
      });
    }

    // Update call with Twilio SID
    await prisma.call.update({
      where: { id: call.id },
      data: { twilioCallSid: twilioCall.sid },
    });

    return NextResponse.json({
      success: true,
      callId: call.id,
      twilioCallSid: twilioCall.sid,
      status: twilioCall.status,
    });
  } catch (error: any) {
    console.error("Dial error:", error);
    
    if (error instanceof z.ZodError) {
      return NextResponse.json(
        { error: "Validation error", details: error.errors },
        { status: 400 }
      );
    }

    return NextResponse.json(
      { error: error.message || "Failed to initiate call" },
      { status: 500 }
    );
  }
}

