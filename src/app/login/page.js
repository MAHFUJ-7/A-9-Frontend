import { Suspense } from "react";
import { redirect } from "next/navigation";
import { headers } from "next/headers";
import { getSessionCookie } from "better-auth/cookies";
import AuthShell from "@/components/auth/AuthShell";
import LoginForm from "@/components/auth/LoginForm";

export const metadata = {
  title: "Sign in",
  description: "Sign in to your RentForge account to manage rentals, favorites and equipment.",
  robots: { index: false, follow: false },
};

export default async function LoginPage() {
  const sessionCookie = getSessionCookie({ headers: await headers() });
  if (sessionCookie) {
    redirect("/dashboard");
  }

  return (
    <AuthShell eyebrow="Member access">
      <Suspense fallback={<div className="h-96 animate-pulse rounded-xl bg-secondary" />}>
        <LoginForm />
      </Suspense>
    </AuthShell>
  );
}
