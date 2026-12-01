import { requireUser } from "@/lib/server-auth";
import DashboardShell from "@/components/dashboard/DashboardShell";

export const metadata = {
  title: "Dashboard",
  robots: { index: false, follow: false },
};

export default async function DashboardLayout({ children }) {
  const { session, role } = await requireUser("/dashboard");
  const user = session.user;

  return (
    <DashboardShell
      user={{ name: user.name, email: user.email, image: user.image }}
      role={role}
    >
      {children}
    </DashboardShell>
  );
}
