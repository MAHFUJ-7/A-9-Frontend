import { requireRole } from "@/lib/server-auth";

export default async function AdminDashboardLayout({ children }) {
  await requireRole("admin", "/dashboard/admin-overview");
  return children;
}
