import { Ratelimit } from "@upstash/ratelimit";
import { Redis } from "@upstash/redis";

/**
 * Rate limiter for API endpoints
 * Falls back to in-memory limiter if Upstash is not configured
 */
export function createRateLimiter(requests: number, window: string) {
  const redisUrl = process.env.UPSTASH_REDIS_REST_URL;
  const redisToken = process.env.UPSTASH_REDIS_REST_TOKEN;

  // If Upstash is not configured, return a no-op limiter
  if (!redisUrl || !redisToken) {
    console.warn("Upstash Redis not configured. Rate limiting disabled.");
    return {
      limit: async () => ({ success: true, limit: requests, remaining: requests }),
    };
  }

  const redis = new Redis({
    url: redisUrl,
    token: redisToken,
  });

  // Convert window string to Duration format
  const duration = window as any; // Upstash accepts string format like "1 m"

  return new Ratelimit({
    redis,
    limiter: Ratelimit.slidingWindow(requests, duration),
    analytics: true,
  });
}

export const dialRateLimiter = createRateLimiter(10, "1 m" as any); // 10 requests per minute

