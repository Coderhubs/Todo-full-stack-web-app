import { createAuthClient } from "better-auth/react";

export const authClient = createAuthClient({
  baseURL: process.env.NEXT_PUBLIC_BETTER_AUTH_URL || "http://localhost:8000/auth",
});

// The React client is the same as the main client in better-auth v1.4+
export const authReact = authClient;