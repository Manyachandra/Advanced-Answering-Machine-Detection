import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

/**
 * Jambonz Dial Webhook
 * Returns TwiML that routes call through Jambonz for AMD
 */
export async function GET(request: NextRequest) {
  const callId = request.nextUrl.searchParams.get("callId");

  if (!callId) {
    return NextResponse.json({ error: "Missing callId" }, { status: 400 });
  }

  // Get Jambonz configuration
  const jambonzUrl = process.env.JAMBONZ_API_URL || "http://localhost:3001";
  const baseUrl = process.env.BETTER_AUTH_URL || request.nextUrl.origin;

  // TwiML to route call through Jambonz
  // In production, you would set up a SIP trunk pointing to Jambonz
  // For now, we'll use a simplified approach with webhooks
  const twiml = `<?xml version="1.0" encoding="UTF-8"?>
<Response>
  <Dial>
    <Sip>
      sip:${callId}@${jambonzUrl};transport=tcp
    </Sip>
  </Dial>
</Response>`;

  return new NextResponse(twiml, {
    headers: {
      "Content-Type": "text/xml",
    },
  });
}

