import { redirect } from "next/navigation";
import { headers } from "next/headers";
import { getSessionCookie } from "better-auth/cookies";
import AuthShell from "@/components/auth/AuthShell";
import RegisterForm from "@/components/auth/RegisterForm";

export const metadata = {
  title: "Create account",
  description: "Create a RentForge account to rent equipment or list your own.",
  robots: { index: false, follow: false },
};

export default async function RegisterPage() {
  const sessionCookie = getSessionCookie({ headers: await headers() });
  if (sessionCookie) {
    redirect("/dashboard");
  }

  return (
    <AuthShell eyebrow="New account">
      <RegisterForm />
    </AuthShell>
  );
}
