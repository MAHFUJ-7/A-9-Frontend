import { createAuthClient } from "better-auth/react";

// The auth routes are served by this same Next.js app (/api/auth/[...all]),
// so the safe base URL is always the current origin. A build-time value is
// still honoured, but a localhost URL baked into a deployed bundle makes every
// sign-in/sign-up request fail with "Failed to fetch", so ignore it in
// production and fall back to the current origin instead.
const configured = process.env.NEXT_PUBLIC_BETTER_AUTH_URL;
const pointsAtLocalhost = Boolean(configured) && /\/\/(localhost|127\.0\.0\.1)(:|$)/.test(configured);
const unusable = pointsAtLocalhost && process.env.NODE_ENV === "production";

export const authClient = createAuthClient({
  baseURL: unusable ? undefined : configured || undefined,
});

export const { signIn, signUp, signOut, useSession, updateUser } = authClient;
