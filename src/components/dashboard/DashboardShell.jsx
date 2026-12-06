"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useState } from "react";
import {
  ArrowUpRight,
  BarChart3,
  ClipboardList,
  Heart,
  LifeBuoy,
  LogOut,
  Menu,
  Package,
  Plus,
  UserRound,
  Users,
  X,
} from "lucide-react";
import { toast } from "sonner";
import { cn } from "cn";
import AmbientBackdrop from "@/components/layout/AmbientBackdrop";
import { signOut } from "@/lib/auth-client";
import { clearAuthCache } from "@/lib/auth-token";
import { DASHBOARD_LINKS, ROLE_DESCRIPTIONS, ROLE_LABELS } from "@/lib/roles";

const ICONS = {
  chart: BarChart3,
  plus: Plus,
  package: Package,
  clipboard: ClipboardList,
  users: Users,
  heart: Heart,
  user: UserRound,
};

export default function DashboardShell({ user, role, children }) {
  const pathname = usePathname();
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const links = DASHBOARD_LINKS[role];
  const current = links.find((link) =>
    link.href === "/dashboard/profile" ? pathname === link.href : pathname.startsWith(link.href),
  );

  const handleSignOut = async () => {
    clearAuthCache();
    await signOut();
    toast.info("Signed out.");
    router.push("/");
    router.refresh();
  };

  const navLinks = (
    <nav className="flex flex-col gap-0.5">
      {links.map((link) => {
        const Icon = ICONS[link.icon] || Package;
        const active = link.href === "/dashboard/profile" ? pathname === link.href : pathname.startsWith(link.href);
        return (
          <Link
            key={link.href}
            href={link.href}
            onClick={() => setOpen(false)}
            className={cn(
              "group flex items-center gap-2.5 rounded-lg px-3 py-2.5 text-[12.5px] font-medium transition",
              active
                ? "bg-primary/12 text-primary"
                : "text-foreground/70 hover:bg-secondary hover:text-foreground",
            )}
          >
            <Icon className={cn("size-4", active ? "text-primary" : "text-muted-foreground")} />
            <span className="flex-1">{link.label}</span>
            {active && <span className="size-1.5 rounded-full bg-primary" />}
          </Link>
        );
      })}
    </nav>
  );

  return (
    <div className="relative w-full px-4 py-7 sm:px-6 lg:px-8 lg:py-10 2xl:px-10">
      <AmbientBackdrop />
      <div className="grid gap-7 lg:grid-cols-[252px_minmax(0,1fr)] lg:gap-10">
        <aside className="hidden lg:block">
          <div className="sticky top-24 space-y-3">
            <div className="overflow-hidden rounded-xl border border-border bg-card">
              <div className="border-b border-border bg-ink px-4 py-4 text-white">
                <p className="font-mono text-[9px] uppercase tracking-[0.2em] text-white/50">
                  Workspace
                </p>
                <p className="mt-1.5 font-heading text-[15px] font-semibold">{ROLE_LABELS[role]}</p>
                <p className="mt-1 text-[11px] leading-4 text-white/55">{ROLE_DESCRIPTIONS[role]}</p>
              </div>
              <div className="flex items-center gap-2.5 px-3 py-3">
                <span className="grid size-9 shrink-0 place-items-center overflow-hidden rounded-lg bg-primary/15 font-heading text-sm font-bold text-primary">
                  {user.image ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={user.image} alt="" className="size-full object-cover" />
                  ) : (
                    (user.name || "U").charAt(0).toUpperCase()
                  )}
                </span>
                <div className="min-w-0">
                  <p className="truncate text-[12.5px] font-semibold">{user.name}</p>
                  <p className="truncate text-[10.5px] text-muted-foreground">{user.email}</p>
                </div>
              </div>
              <div className="border-t border-border p-2">{navLinks}</div>
            </div>

            <div className="rounded-xl border border-border bg-card p-3">
              <Link
                href="/"
                className="flex items-center gap-2 rounded-lg px-2.5 py-2 text-[12px] font-medium text-muted-foreground transition hover:bg-secondary hover:text-foreground"
              >
                <ArrowUpRight className="size-3.5" /> Back to marketplace
              </Link>
              <button
                type="button"
                onClick={handleSignOut}
                className="flex w-full items-center gap-2 rounded-lg px-2.5 py-2 text-left text-[12px] font-medium text-destructive transition hover:bg-destructive/10"
              >
                <LogOut className="size-3.5" /> Sign out
              </button>
            </div>

            <div className="flex items-start gap-2 rounded-lg border border-dashed border-border p-3 text-[11px] leading-4 text-muted-foreground">
              <LifeBuoy className="mt-0.5 size-3.5 shrink-0 text-primary" />
              Need a hand? Email hello@rentforge.io and we&apos;ll help you sort it out.
            </div>
          </div>
        </aside>

        <div className="min-w-0">
          <div className="mb-5 flex items-center justify-between gap-3 border-b border-border pb-3 lg:hidden">
            <div className="flex min-w-0 items-center gap-2.5">
              <span className="grid size-8 shrink-0 place-items-center overflow-hidden rounded-lg bg-primary/15 font-heading text-xs font-bold text-primary">
                {user.image ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={user.image} alt="" className="size-full object-cover" />
                ) : (
                  (user.name || "U").charAt(0).toUpperCase()
                )}
              </span>
              <div className="min-w-0">
                <p className="truncate text-[12px] font-semibold">{current?.label || ROLE_LABELS[role]}</p>
                <p className="truncate text-[10px] text-muted-foreground">{ROLE_LABELS[role]} workspace</p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setOpen((value) => !value)}
              className="grid size-9 place-items-center rounded-lg border border-border bg-card"
              aria-label="Toggle dashboard menu"
            >
              {open ? <X className="size-4" /> : <Menu className="size-4" />}
            </button>
          </div>

          {open && (
            <div className="mb-5 rounded-xl border border-border bg-card p-2 lg:hidden">
              {navLinks}
              <div className="mt-1 border-t border-border pt-1">
                <button
                  type="button"
                  onClick={handleSignOut}
                  className="flex w-full items-center gap-2 rounded-lg px-3 py-2.5 text-left text-[12.5px] font-medium text-destructive"
                >
                  <LogOut className="size-4" /> Sign out
                </button>
              </div>
            </div>
          )}

          {children}
        </div>
      </div>
    </div>
  );
}
