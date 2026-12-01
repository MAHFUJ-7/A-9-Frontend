import { requireRole } from "@/lib/server-auth";

export default async function OwnerDashboardLayout({ children }) {
  await requireRole("owner", "/dashboard/overview");
  return children;
}
