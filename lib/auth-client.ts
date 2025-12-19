import { createAuthClient as betterAuthCreateClient } from "better-auth/react";

export const createAuthClient = () => {
  return betterAuthCreateClient({
    baseURL: process.env.NEXT_PUBLIC_BETTER_AUTH_URL || "http://localhost:3000",
  });
};

