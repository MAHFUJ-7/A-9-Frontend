"use client";

import { useMemo, useState } from "react";
import { toast } from "sonner";
import {
  CalendarDays,
  Check,
  CheckCircle2,
  ClipboardList,
  Clock3,
  ImageOff,
  Loader2,
  Search,
  XCircle,
} from "lucide-react";
import { useApi } from "@/hooks/use-api";
import { authFetch } from "@/lib/client-api";
import { formatCurrency, formatDate, formatDateRange } from "@/lib/format";
import PageHeader from "@/components/dashboard/PageHeader";
import StatCard from "@/components/ui-bits/StatCard";
import { sizedImage } from "@/lib/image";
import StatusBadge from "@/components/ui-bits/StatusBadge";
import EmptyState from "@/components/ui-bits/EmptyState";
import { BRAND_MUTED as COLOR_MUTED, BRAND_ORANGE as COLOR_BRAND } from "@/lib/colors";

const TABS = ["all", "pending", "confirmed", "completed", "cancelled"];

const ACTIONS = {
  pending: [
    { status: "confirmed", label: "Confirm", icon: Check, style: "primary" },
    { status: "cancelled", label: "Cancel", icon: XCircle, style: "danger", confirm: true },
  ],
  confirmed: [
    { status: "completed", label: "Complete", icon: CheckCircle2, style: "primary" },
    { status: "cancelled", label: "Cancel", icon: XCircle, style: "danger", confirm: true },
  ],
  completed: [],
  cancelled: [],
};

export default function MyEquipmentRentalPage() {
  const { data, loading, error, refetch } = useApi("/api/bookings/owner");
  const [tab, setTab] = useState("all");
  const [search, setSearch] = useState("");
  const [updating, setUpdating] = useState(null);
  const bookings = useMemo(() => (Array.isArray(data) ? data : []), [data]);

  const counts = {
    pending: bookings.filter((booking) => booking.bookingStatus === "pending").length,
    confirmed: bookings.filter((booking) => booking.bookingStatus === "confirmed").length,
    completed: bookings.filter((booking) => booking.bookingStatus === "completed").length,
    cancelled: bookings.filter((booking) => booking.bookingStatus === "cancelled").length,
  };
  const earnings = bookings
    .filter((booking) => booking.paymentStatus === "paid" && booking.bookingStatus !== "cancelled")
    .reduce((sum, booking) => sum + Number(booking.totalAmount || 0), 0);

  const visible = useMemo(() => {
    const term = search.trim().toLowerCase();
    return bookings.filter((booking) => {
      const matchesTab = tab === "all" || booking.bookingStatus === tab;
      const matchesSearch =
        !term ||
        booking.equipmentName?.toLowerCase().includes(term) ||
        booking.customerName?.toLowerCase().includes(term) ||
        booking.customerEmail?.toLowerCase().includes(term);
      return matchesTab && matchesSearch;
    });
  }, [bookings, tab, search]);

  const updateStatus = async (booking, status, confirm = false) => {
    if (confirm) {
      const { default: Swal } = await import("sweetalert2");
      const confirmation = await Swal.fire({
        title: "Cancel this rental?",
        text: `${booking.equipmentName} for ${booking.customerName || booking.customerEmail}`,
        icon: "warning",
        showCancelButton: true,
        confirmButtonText: "Cancel rental",
        cancelButtonText: "Keep it",
        confirmButtonColor: COLOR_BRAND,
        cancelButtonColor: COLOR_MUTED,
        background: "var(--card)",
        color: "var(--foreground)",
      });
      if (!confirmation.isConfirmed) return;
    }

    setUpdating(`${booking.id}:${status}`);
    try {
      await authFetch(`/api/bookings/${booking.id}/status`, {
        method: "PATCH",
        body: JSON.stringify({ status }),
      });
      toast.success(`Booking marked ${status}.`);
      refetch();
    } catch (err) {
      toast.error(err.message || "Could not update the booking.");
    } finally {
      setUpdating(null);
    }
  };

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Owner dashboard"
        title="My equipment rental"
        description="Approve requests, coordinate handovers and close out rentals."
      />

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard label="Pending requests" value={counts.pending} hint="Awaiting your decision" icon={Clock3} />
        <StatCard label="Confirmed" value={counts.confirmed} hint="Ready for handover" icon={ClipboardList} />
        <StatCard label="Completed" value={counts.completed} hint="Closed rentals" icon={CheckCircle2} />
        <StatCard label="Earnings" value={formatCurrency(earnings)} hint="Paid, not cancelled" icon={CalendarDays} tone="dark" />
      </div>

      <div className="rounded-xl border border-border bg-card">
        <div className="flex flex-col gap-3 border-b border-border p-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-1 overflow-x-auto">
            {TABS.map((option) => {
              const count = option === "all" ? bookings.length : counts[option] || 0;
              return (
                <button
                  key={option}
                  type="button"
                  onClick={() => setTab(option)}
                  className={`flex shrink-0 items-center gap-1.5 rounded-md px-2.5 py-1.5 text-[11.5px] font-medium capitalize transition ${
                    tab === option ? "bg-primary/12 text-primary" : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  {option}
                  <span className="font-mono text-[8.5px] opacity-60">{count}</span>
                </button>
              );
            })}
          </div>
          <label className="flex items-center gap-2 rounded-md border border-input bg-background px-2.5">
            <Search className="size-3.5 text-muted-foreground" />
            <input
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search rentals…"
              className="h-8 w-full bg-transparent text-[11.5px] outline-none sm:w-48"
            />
          </label>
        </div>

        {loading ? (
          <div className="space-y-2 p-4">
            {Array.from({ length: 4 }).map((_, index) => (
              <div key={index} className="h-14 animate-pulse rounded-lg bg-secondary" />
            ))}
          </div>
        ) : error ? (
          <div className="p-6">
            <EmptyState
              icon={XCircle}
              compact
              title="Could not load rental requests"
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
            <EmptyState
              icon={ClipboardList}
              compact
              title="No rental requests here"
              description="When customers book your equipment, their requests will appear in this list."
            />
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[980px] text-left text-[12px]">
              <thead>
                <tr className="border-b border-border bg-secondary/40 font-mono text-[8.5px] uppercase tracking-[0.14em] text-muted-foreground">
                  <th className="px-4 py-2.5 font-medium">Customer</th>
                  <th className="px-4 py-2.5 font-medium">Equipment</th>
                  <th className="px-4 py-2.5 font-medium">Duration</th>
                  <th className="px-4 py-2.5 font-medium">Quantity</th>
                  <th className="px-4 py-2.5 font-medium">Booking amount</th>
                  <th className="px-4 py-2.5 font-medium">Payment status</th>
                  <th className="px-4 py-2.5 font-medium">Booking status</th>
                  <th className="px-4 py-2.5 text-right font-medium">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {visible.map((booking) => (
                  <tr key={booking.id} className="align-middle transition hover:bg-secondary/25">
                    <td className="px-4 py-3">
                      <p className="max-w-40 truncate font-medium">{booking.customerName || "Customer"}</p>
                      <p className="max-w-40 truncate text-[10px] text-muted-foreground">{booking.customerEmail}</p>
                      <p className="mt-0.5 text-[10px] text-muted-foreground">{booking.contactNumber}</p>
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-2">
                        <span className="grid size-9 shrink-0 place-items-center overflow-hidden rounded-md bg-secondary">
                          {booking.equipmentImage ? (
                            // eslint-disable-next-line @next/next/no-img-element
                            <img src={sizedImage(booking.equipmentImage, 160)} alt="" loading="lazy" decoding="async" className="size-full object-cover" />
                          ) : (
                            <ImageOff className="size-3.5 text-muted-foreground" />
                          )}
                        </span>
                        <div className="min-w-0">
                          <p className="max-w-44 truncate font-medium">{booking.equipmentName}</p>
                          <p className="mt-0.5 font-mono text-[8.5px] uppercase tracking-[0.1em] text-muted-foreground">
                            #{booking.id?.slice(-6)} · booked {formatDate(booking.createdAt)}
                          </p>
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-3 text-[10.5px] text-muted-foreground">
                      {formatDateRange(booking.startDate, booking.endDate)}
                    </td>
                    <td className="px-4 py-3 text-[11px] text-muted-foreground">{booking.quantity}</td>
                    <td className="px-4 py-3 font-heading text-[13px] font-semibold">
                      {formatCurrency(booking.totalAmount)}
                    </td>
                    <td className="px-4 py-3">
                      <StatusBadge status={booking.paymentStatus} />
                    </td>
                    <td className="px-4 py-3">
                      <StatusBadge status={booking.bookingStatus} />
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex flex-wrap items-center justify-end gap-1.5">
                        {(ACTIONS[booking.bookingStatus] || []).map((action) => (
                          <button
                            key={action.status}
                            type="button"
                            disabled={updating === `${booking.id}:${action.status}`}
                            onClick={() => updateStatus(booking, action.status, action.confirm)}
                            className={`inline-flex h-7 items-center gap-1 rounded-md px-2 text-[10px] font-semibold transition disabled:opacity-50 ${
                              action.style === "primary"
                                ? "bg-primary text-primary-foreground hover:bg-primary/90"
                                : "border border-destructive/25 text-destructive hover:bg-destructive/10"
                            }`}
                          >
                            {updating === `${booking.id}:${action.status}` ? (
                              <Loader2 className="size-3 animate-spin" />
                            ) : (
                              <action.icon className="size-3" />
                            )}
                            {action.label}
                          </button>
                        ))}
                        {booking.bookingStatus === "completed" && (
                          <span className="font-mono text-[9px] uppercase tracking-[0.12em] text-emerald-600">
                            Closed
                          </span>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
