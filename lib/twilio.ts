import twilio from "twilio";

/**
 * Get Twilio client instance
 * Lazy initialization to avoid build-time errors
 */
export function getTwilioClient() {
  const accountSid = process.env.TWILIO_ACCOUNT_SID;
  const authToken = process.env.TWILIO_AUTH_TOKEN;

  if (!accountSid || !authToken) {
    throw new Error("Twilio credentials are missing from environment variables");
  }

  return twilio(accountSid, authToken);
}

// Export a getter function instead of direct initialization
export const twilioClient = new Proxy({} as ReturnType<typeof twilio>, {
  get(_target, prop) {
    return getTwilioClient()[prop as keyof ReturnType<typeof twilio>];
  },
});

export type AMDStrategy = "twilio_native" | "jambonz" | "huggingface" | "gemini";

