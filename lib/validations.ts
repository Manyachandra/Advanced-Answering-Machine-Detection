import { z } from "zod";

/**
 * Validation schemas for API endpoints
 */
export const phoneNumberSchema = z
  .string()
  .regex(/^\+1[0-9]{10}$/, "Must be a valid US toll-free number (+1XXXXXXXXXX)");

export const amdStrategySchema = z.enum(["twilio_native", "jambonz", "huggingface", "gemini"]);

export const dialRequestSchema = z.object({
  targetNumber: phoneNumberSchema,
  amdStrategy: amdStrategySchema,
});

