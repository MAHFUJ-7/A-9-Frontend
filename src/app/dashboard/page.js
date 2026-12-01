import { redirect } from "next/navigation";
import { requireUser } from "@/lib/server-auth";
import { DASHBOARD_HOME } from "@/lib/roles";

export default async function DashboardIndexPage() {
  const { role } = await requireUser("/dashboard");
  redirect(DASHBOARD_HOME[role]);
}
