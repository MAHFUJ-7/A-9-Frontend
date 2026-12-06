"use client";

import { useMemo, useState } from "react";
import { toast } from "sonner";
import {
  Loader2,
  Search,
  ShieldCheck,
  Trash2,
  UserCog,
  UserRound,
  Users,
  XCircle,
} from "lucide-react";
import { useApi } from "@/hooks/use-api";
import { useSession } from "@/lib/auth-client";
import { authFetch } from "@/lib/client-api";
import { formatDate, initials } from "@/lib/format";
import PageHeader from "@/components/dashboard/PageHeader";
import StatCard from "@/components/ui-bits/StatCard";
import EmptyState from "@/components/ui-bits/EmptyState";
import { BRAND_MUTED as COLOR_MUTED, BRAND_ORANGE as COLOR_BRAND } from "@/lib/colors";

const ROLES = ["customer", "owner", "admin"];

export default function AllUsersPage() {
  const { data: session } = useSession();
  const { data, loading, error, refetch } = useApi("/api/users");
  const [search, setSearch] = useState("");
  const [busy, setBusy] = useState(null);
  const users = useMemo(() => (Array.isArray(data) ? data : []), [data]);

  const counts = {
    customer: users.filter((user) => (user.role || "customer") === "customer").length,
    owner: users.filter((user) => user.role === "owner").length,
    admin: users.filter((user) => user.role === "admin").length,
  };

  const visible = useMemo(() => {
    const term = search.trim().toLowerCase();
    if (!term) return users;
    return users.filter(
      (user) =>
        user.name?.toLowerCase().includes(term) ||
        user.email?.toLowerCase().includes(term) ||
        user.role?.toLowerCase().includes(term),
    );
  }, [users, search]);

  const changeRole = async (user, role) => {
    if (role === (user.role || "customer")) return;
    setBusy(`${user.id}:role`);
    try {
      await authFetch(`/api/users/${user.id}/role`, {
        method: "PATCH",
        body: JSON.stringify({ role }),
      });
      toast.success(`${user.name || user.email} is now ${role}.`);
      refetch();
    } catch (err) {
      toast.error(err.message || "Could not update the role.");
    } finally {
      setBusy(null);
    }
  };

  const remove = async (user) => {
    const { default: Swal } = await import("sweetalert2");
    const confirmation = await Swal.fire({
      title: "Delete this account?",
      text: `${user.email} will lose access immediately. This cannot be undone.`,
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: "Delete account",
      cancelButtonText: "Keep account",
      confirmButtonColor: COLOR_BRAND,
      cancelButtonColor: COLOR_MUTED,
      background: "var(--card)",
      color: "var(--foreground)",
    });
    if (!confirmation.isConfirmed) return;

    setBusy(`${user.id}:delete`);
    try {
      await authFetch(`/api/users/${user.id}`, { method: "DELETE" });
      toast.success("Account deleted.");
      refetch();
    } catch (err) {
      toast.error(err.message || "Could not delete the account.");
    } finally {
      setBusy(null);
    }
  };

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Admin dashboard"
        title="All users"
        description="Review accounts, adjust roles and keep the marketplace safe."
      />

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard label="Total users" value={users.length} hint="All registered accounts" icon={Users} />
        <StatCard label="Customers" value={counts.customer} hint="Default role" icon={UserRound} />
        <StatCard label="Owners" value={counts.owner} hint="Can list equipment" icon={UserCog} />
        <StatCard label="Admins" value={counts.admin} hint="Full platform access" icon={ShieldCheck} tone="dark" />
      </div>

      <div className="rounded-xl border border-border bg-card">
        <div className="flex flex-col gap-3 border-b border-border p-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="font-heading text-[15px] font-semibold">Accounts</h2>
            <p className="mt-0.5 text-[10.5px] text-muted-foreground">
              Role changes are applied immediately to new API sessions.
            </p>
          </div>
          <label className="flex items-center gap-2 rounded-md border border-input bg-background px-2.5">
            <Search className="size-3.5 text-muted-foreground" />
            <input
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search name, email or role…"
              className="h-8 w-full bg-transparent text-[11.5px] outline-none sm:w-60"
            />
          </label>
        </div>

        {loading ? (
          <div className="space-y-2 p-4">
            {Array.from({ length: 5 }).map((_, index) => (
              <div key={index} className="h-14 animate-pulse rounded-lg bg-secondary" />
            ))}
          </div>
        ) : error ? (
          <div className="p-6">
            <EmptyState
              icon={XCircle}
              compact
              title="Could not load users"
              description={error.message || "Refresh the page and try again."}
              action={
                <button
                  type="button"
                  onClick={refetch}
                  className="inline-flex h-9 items-center rounded-lg bg-primary px-4 text-[12.5px] font-semibold text-primary-foreground"
                >
                  Retry
                </button>
              }
            />
          </div>
        ) : visible.length === 0 ? (
          <div className="p-6">
            <EmptyState icon={Users} compact title="No matching users" description="Try a different search term." />
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[640px] text-left text-[12px]">
              <thead>
                <tr className="border-b border-border bg-secondary/40 font-mono text-[8.5px] uppercase tracking-[0.14em] text-muted-foreground">
                  <th className="px-4 py-2.5 font-medium">Name</th>
                  <th className="px-4 py-2.5 font-medium">Email</th>
                  <th className="px-4 py-2.5 font-medium">Joined</th>
                  <th className="px-4 py-2.5 font-medium">Role</th>
                  <th className="px-4 py-2.5 text-right font-medium">Manage</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {visible.map((user) => {
                  const isSelf = user.email === session?.user?.email;
                  return (
                    <tr key={user.id} className="transition hover:bg-secondary/25">
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-2.5">
                          <span className="grid size-8 shrink-0 place-items-center overflow-hidden rounded-lg bg-primary/12 text-[10px] font-bold text-primary">
                            {user.image ? (
                              // eslint-disable-next-line @next/next/no-img-element
                              <img src={user.image} alt="" className="size-full object-cover" />
                            ) : (
                              initials(user.name)
                            )}
                          </span>
                          <div className="min-w-0">
                            <p className="truncate font-medium">
                              {user.name || "Unnamed"}{" "}
                              {isSelf && (
                                <span className="rounded bg-primary/12 px-1.5 py-0.5 font-mono text-[8px] uppercase tracking-[0.1em] text-primary">
                                  You
                                </span>
                              )}
                            </p>
                          </div>
                        </div>
                      </td>
                      <td className="px-4 py-3 text-[10.5px] text-muted-foreground">{user.email}</td>
                      <td className="px-4 py-3 text-[10.5px] text-muted-foreground">{formatDate(user.createdAt)}</td>
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-1.5">
                          <select
                            value={user.role || "customer"}
                            title="Change role"
                            aria-label={`Change role for ${user.name || user.email}`}
                            disabled={isSelf || busy === `${user.id}:role`}
                            onChange={(event) => changeRole(user, event.target.value)}
                            className="h-8 rounded-md border border-input bg-background px-2 capitalize outline-none focus:border-primary disabled:opacity-50"
                          >
                            {ROLES.map((role) => (
                              <option key={role} value={role} className="capitalize">
                                {role}
                              </option>
                            ))}
                          </select>
                          {busy === `${user.id}:role` && <Loader2 className="size-3 animate-spin text-primary" />}
                        </div>
                      </td>
                      <td className="px-4 py-3 text-right">
                        <button
                          type="button"
                          disabled={isSelf || user.role === "admin" || busy === `${user.id}:delete`}
                          onClick={() => remove(user)}
                          title={
                            user.role === "admin"
                              ? "Demote the admin before deleting"
                              : isSelf
                                ? "You cannot delete your own account"
                                : "Delete account"
                          }
                          className="inline-grid size-7 place-items-center rounded-md border border-destructive/20 text-destructive transition hover:bg-destructive/10 disabled:cursor-not-allowed disabled:opacity-30"
                        >
                          {busy === `${user.id}:delete` ? (
                            <Loader2 className="size-3 animate-spin" />
                          ) : (
                            <Trash2 className="size-3" />
                          )}
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
