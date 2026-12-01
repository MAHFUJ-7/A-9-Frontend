"use client";

import Link from "next/link";
import {
  ArrowUpRight,
  CircleDollarSign,
  ClipboardList,
  Clock3,
  Package,
  Plus,
  TrendingUp,
  XCircle,
} from "lucide-react";
import { useApi } from "@/hooks/use-api";
import { formatCurrency, formatDateRange } from "@/lib/format";
import PageHeader from "@/components/dashboard/PageHeader";
import StatCard from "@/components/ui-bits/StatCard";
import StatusBadge from "@/components/ui-bits/StatusBadge";
import AnalyticsChart from "@/components/dashboard/AnalyticsChart";
import EmptyState from "@/components/ui-bits/EmptyState";

export default function OwnerOverviewPage() {
  const analytics = useApi("/api/analytics/owner");
  const bookings = useApi("/api/bookings/owner");
  const data = analytics.data || {};
  const pending = (bookings.data || []).filter((booking) => booking.bookingStatus === "pending");

  if (analytics.error) {
    return (
      <EmptyState
        icon={XCircle}
        title="Could not load your analytics"
        description={analytics.error.message || "Refresh the page and try again."}
        action={
          <button
            type="button"
            onClick={analytics.refetch}
            className="inline-flex h-9 items-center rounded-lg bg-primary px-4 text-[12.5px] font-semibold text-primary-foreground"
          >
            Retry
          </button>
        }
      />
    );
  }

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Owner dashboard"
        title="Overview"
        description="Your listings, rental requests and earnings at a glance."
        actions={
          <Link
            href="/dashboard/add-equipment"
            className="inline-flex h-9 items-center gap-1.5 rounded-lg bg-primary px-4 text-[12px] font-semibold text-primary-foreground transition hover:bg-primary/90"
          >
            <Plus className="size-3.5" /> Add equipment
          </Link>
        }
      />

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          label="Listed equipment"
          value={analytics.loading ? "—" : data.totalListedEquipment ?? 0}
          hint="Across all statuses"
          icon={Package}
        />
        <StatCard
          label="Pending requests"
          value={analytics.loading ? "—" : data.pendingRequests ?? 0}
          hint="Needs your approval"
          icon={Clock3}
        />
        <StatCard
          label="Completed rentals"
          value={analytics.loading ? "—" : data.completedRentals ?? 0}
          hint="Confirmed + completed"
          icon={ClipboardList}
        />
        <StatCard
          label="Total earnings"
          value={analytics.loading ? "—" : formatCurrency(data.totalEarnings ?? 0)}
          hint="From paid bookings"
          icon={CircleDollarSign}
          tone="dark"
        />
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        <div className="rounded-xl border border-border bg-card p-5">
          <div className="flex items-start justify-between gap-3">
            <div>
              <p className="font-mono text-[9px] uppercase tracking-[0.16em] text-muted-foreground">Revenue</p>
              <h2 className="mt-1 font-heading text-[16px] font-semibold">Monthly earnings</h2>
            </div>
            <span className="grid size-8 place-items-center rounded-lg bg-secondary text-primary">
              <TrendingUp className="size-4" />
            </span>
          </div>
          <div className="mt-4">
            <AnalyticsChart
              data={data.monthlyEarnings || []}
              dataKey="earnings"
              type="area"
              currency
              emptyLabel="Earnings appear after your first paid booking"
            />
          </div>
        </div>

        <div className="rounded-xl border border-border bg-card p-5">
          <div className="flex items-start justify-between gap-3">
            <div>
              <p className="font-mono text-[9px] uppercase tracking-[0.16em] text-muted-foreground">Volume</p>
              <h2 className="mt-1 font-heading text-[16px] font-semibold">Bookings per month</h2>
            </div>
            <span className="grid size-8 place-items-center rounded-lg bg-secondary text-primary">
              <ClipboardList className="size-4" />
            </span>
          </div>
          <div className="mt-4">
            <AnalyticsChart
              data={data.monthlyEarnings || []}
              dataKey="bookings"
              type="bar"
              emptyLabel="No bookings recorded yet"
            />
          </div>
        </div>
      </div>

      <div className="rounded-xl border border-border bg-card">
        <div className="flex items-center justify-between gap-3 border-b border-border px-5 py-4">
          <div>
            <h2 className="font-heading text-[16px] font-semibold">Rental requests</h2>
            <p className="mt-0.5 text-[11px] text-muted-foreground">Pending requests that need a decision.</p>
          </div>
          <Link
            href="/dashboard/my-equipment-rental"
            className="inline-flex items-center gap-1 text-[11.5px] font-semibold text-primary hover:underline"
          >
            Manage all <ArrowUpRight className="size-3.5" />
          </Link>
        </div>

        {bookings.loading ? (
          <div className="space-y-2 p-4">
            {Array.from({ length: 3 }).map((_, index) => (
              <div key={index} className="h-14 animate-pulse rounded-lg bg-secondary" />
            ))}
          </div>
        ) : pending.length === 0 ? (
          <div className="px-5 py-10 text-center">
            <p className="text-[12.5px] font-medium">No pending requests</p>
            <p className="mt-1 text-[11px] text-muted-foreground">
              New booking requests will appear here the moment a customer pays.
            </p>
          </div>
        ) : (
          <div className="divide-y divide-border">
            {pending.slice(0, 4).map((booking) => (
              <div key={booking.id} className="flex flex-wrap items-center justify-between gap-3 px-5 py-3.5">
                <div className="min-w-0">
                  <p className="truncate text-[12.5px] font-medium">{booking.equipmentName}</p>
                  <p className="mt-0.5 text-[10.5px] text-muted-foreground">
                    {booking.customerName || booking.customerEmail} ·{" "}
                    {formatDateRange(booking.startDate, booking.endDate)}
                  </p>
                </div>
                <div className="flex items-center gap-3">
                  <StatusBadge status={booking.bookingStatus} />
                  <span className="font-heading text-[14px] font-semibold">{formatCurrency(booking.totalAmount)}</span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
