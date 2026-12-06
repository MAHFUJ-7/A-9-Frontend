"use client";

import Link from "next/link";
import {
  ArrowUpRight,
  CheckCircle2,
  CircleDollarSign,
  ClipboardList,
  Package,
  ShieldAlert,
  TrendingUp,
  Users,
  XCircle,
} from "lucide-react";
import { useApi } from "@/hooks/use-api";
import { formatCurrency } from "@/lib/format";
import PageHeader from "@/components/dashboard/PageHeader";
import StatCard from "@/components/ui-bits/StatCard";
import AnalyticsChart from "@/components/dashboard/AnalyticsChart";
import EmptyState from "@/components/ui-bits/EmptyState";

export default function AdminOverviewPage() {
  const { data: analytics, loading, error, refetch } = useApi("/api/analytics/admin");
  const data = analytics || {};

  if (error) {
    return (
      <EmptyState
        icon={XCircle}
        title="Could not load platform analytics"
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
    );
  }

  const breakdown = [
    { label: "Customers", value: data.totalCustomers || 0, color: "bg-primary" },
    { label: "Owners", value: data.totalOwners || 0, color: "bg-emerald-500" },
    { label: "Admins", value: Math.max(0, (data.totalUsers || 0) - (data.totalCustomers || 0) - (data.totalOwners || 0)), color: "bg-sky-500" },
  ];
  const totalUsers = Math.max(1, data.totalUsers || 0);

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Admin dashboard"
        title="Platform overview"
        description="Marketplace health, revenue and moderation queues at a glance."
        actions={
          <Link
            href="/dashboard/all-equipment"
            className="inline-flex h-9 items-center gap-1.5 rounded-lg bg-primary px-4 text-[12px] font-semibold text-primary-foreground transition hover:bg-primary/90"
          >
            Review listings <ArrowUpRight className="size-3.5" />
          </Link>
        }
      />

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        <StatCard label="Total users" value={loading ? "—" : data.totalUsers ?? 0} hint={`${data.totalCustomers ?? 0} customers · ${data.totalOwners ?? 0} owners`} icon={Users} />
        <StatCard label="Equipment" value={loading ? "—" : data.totalEquipment ?? 0} hint="All listed items" icon={Package} />
        <StatCard label="Total bookings" value={loading ? "—" : data.totalBookings ?? 0} hint="Across all statuses" icon={ClipboardList} />
        <StatCard
          label="Platform revenue"
          value={loading ? "—" : formatCurrency(data.totalRevenue ?? 0)}
          hint="Paid bookings"
          icon={CircleDollarSign}
          tone="dark"
        />
        <StatCard
          label="Pending approvals"
          value={loading ? "—" : data.pendingApprovals ?? 0}
          hint="Listings awaiting review"
          icon={ShieldAlert}
        />
        <StatCard
          label="Completed rentals"
          value={loading ? "—" : data.completedRentals ?? 0}
          hint="Confirmed and completed"
          icon={CheckCircle2}
        />
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        <div className="rounded-xl border border-border bg-card p-5">
          <div className="flex items-start justify-between gap-3">
            <div>
              <p className="font-mono text-[9px] uppercase tracking-[0.16em] text-muted-foreground">Volume</p>
              <h2 className="mt-1 font-heading text-[16px] font-semibold">Monthly bookings</h2>
            </div>
            <span className="grid size-8 place-items-center rounded-lg bg-secondary text-primary">
              <ClipboardList className="size-4" />
            </span>
          </div>
          <div className="mt-4">
            <AnalyticsChart
              data={data.monthlyBookings || []}
              dataKey="bookings"
              type="bar"
              emptyLabel="No bookings recorded yet"
            />
          </div>
        </div>

        <div className="rounded-xl border border-border bg-card p-5">
          <div className="flex items-start justify-between gap-3">
            <div>
              <p className="font-mono text-[9px] uppercase tracking-[0.16em] text-muted-foreground">Revenue</p>
              <h2 className="mt-1 font-heading text-[16px] font-semibold">Monthly paid revenue</h2>
            </div>
            <span className="grid size-8 place-items-center rounded-lg bg-secondary text-primary">
              <TrendingUp className="size-4" />
            </span>
          </div>
          <div className="mt-4">
            <AnalyticsChart
              data={data.monthlyBookings || []}
              dataKey="revenue"
              type="area"
              currency
              emptyLabel="Revenue appears after the first paid booking"
            />
          </div>
        </div>
      </div>

      <div className="grid gap-4 lg:grid-cols-[1.2fr_0.8fr]">
        <div className="rounded-xl border border-border bg-card p-5">
          <div className="flex items-start justify-between gap-3">
            <div>
              <h2 className="font-heading text-[16px] font-semibold">User breakdown</h2>
              <p className="mt-0.5 text-[11px] text-muted-foreground">Role distribution across the marketplace.</p>
            </div>
            <Link
              href="/dashboard/all-users"
              className="inline-flex items-center gap-1 text-[11.5px] font-semibold text-primary hover:underline"
            >
              Manage users <ArrowUpRight className="size-3.5" />
            </Link>
          </div>
          <div className="mt-5 space-y-4">
            {breakdown.map((item) => (
              <div key={item.label}>
                <div className="flex items-center justify-between text-[11.5px]">
                  <span className="text-muted-foreground">{item.label}</span>
                  <span className="font-mono font-medium">{item.value}</span>
                </div>
                <div className="mt-1.5 h-1.5 overflow-hidden rounded-full bg-secondary">
                  <div
                    className={`h-full rounded-full ${item.color}`}
                    style={{ width: `${Math.round((item.value / totalUsers) * 100)}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-xl border border-amber-500/25 bg-amber-500/8 p-5">
          <span className="grid size-9 place-items-center rounded-lg bg-amber-500/15 text-amber-600">
            <ShieldAlert className="size-4" />
          </span>
          <h2 className="mt-3 font-heading text-lg font-semibold">
            {data.pendingApprovals || 0} listing{(data.pendingApprovals || 0) === 1 ? "" : "s"} awaiting review
          </h2>
          <p className="mt-1 text-[11.5px] leading-5 text-muted-foreground">
            Approve or reject new equipment so the catalogue stays trustworthy. Pending
            listings are hidden from the public site until you act.
          </p>
          <Link
            href="/dashboard/all-equipment"
            className="mt-4 inline-flex h-9 items-center gap-1.5 rounded-lg bg-amber-500 px-4 text-[12px] font-semibold text-white transition hover:bg-amber-600"
          >
            Open moderation queue <ArrowUpRight className="size-3.5" />
          </Link>
        </div>
      </div>
    </div>
  );
}
