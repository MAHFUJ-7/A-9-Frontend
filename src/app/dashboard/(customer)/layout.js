import { requireRole } from "@/lib/server-auth";

export default async function CustomerDashboardLayout({ children }) {
  await requireRole("customer", "/dashboard/my-rentals");
  return children;
}
