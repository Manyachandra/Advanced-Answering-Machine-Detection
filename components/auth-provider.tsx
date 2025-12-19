"use client";

import { createAuthClient } from "@/lib/auth-client";

const authClient = createAuthClient();

export function AuthProvider({ children }: { children: React.ReactNode }) {
  return children;
}

