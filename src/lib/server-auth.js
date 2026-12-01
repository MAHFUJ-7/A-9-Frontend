import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { auth } from "@/lib/auth";
import { DASHBOARD_HOME, normalizeRole } from "@/lib/roles";

export async function getServerSession() {
  return auth.api.getSession({ headers: await headers() });
}

export async function requireUser(callbackUrl = "/dashboard") {
  const session = await getServerSession();
  if (!session?.user) {
    redirect(`/login?callbackUrl=${encodeURIComponent(callbackUrl)}`);
  }
  return { session, role: normalizeRole(session.user.role) };
}

export async function requireRole(role, callbackUrl = "/dashboard") {
  const { session, role: actualRole } = await requireUser(callbackUrl);
  if (actualRole !== role) {
    redirect(DASHBOARD_HOME[actualRole]);
  }
  return { session, role: actualRole };
}
