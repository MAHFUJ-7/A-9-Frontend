import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { auth, authDb } from "@/lib/auth";
import { DASHBOARD_HOME, normalizeRole } from "@/lib/roles";

export async function getServerSession() {
  return auth.api.getSession({ headers: await headers() });
}

async function resolveRole(session) {
  const email = session?.user?.email?.toLowerCase();
  if (email) {
    try {
      const user = await authDb.collection("users").findOne({ email }, { projection: { role: 1 } });
      if (user?.role) return normalizeRole(user.role);
    } catch {
    }
  }
  return normalizeRole(session?.user?.role);
}

export async function requireUser(callbackUrl = "/dashboard") {
  const session = await getServerSession();
  if (!session?.user) {
    redirect(`/login?callbackUrl=${encodeURIComponent(callbackUrl)}`);
  }
  const role = await resolveRole(session);
  return { session, role };
}

export async function requireRole(role, callbackUrl = "/dashboard") {
  const { session, role: actualRole } = await requireUser(callbackUrl);
  if (actualRole !== role) {
    redirect(DASHBOARD_HOME[actualRole]);
  }
  return { session, role: actualRole };
}
