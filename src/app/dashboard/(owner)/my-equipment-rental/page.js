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
  MapPin,
  Phone,
  Search,
  XCircle,
} from "lucide-react";
import { useApi } from "@/hooks/use-api";
import { authFetch } from "@/lib/client-api";
import { formatCurrency, formatDateRange } from "@/lib/format";
import PageHeader from "@/components/dashboard/PageHeader";
import StatCard from "@/components/ui-bits/StatCard";
import StatusBadge from "@/components/ui-bits/StatusBadge";
import EmptyState from "@/components/ui-bits/EmptyState";
import { BRAND_MUTED as COLOR_MUTED, BRAND_ORANGE as COLOR_BRAND } from "@/lib/colors";

const TABS = ["all", "pending", "confirmed", "completed", "cancelled"];

const ACTIONS = {
  pending: [
    { status: "confirmed", label: "Confirm booking", icon: Check, style: "primary" },
    { status: "cancelled", label: "Cancel", icon: XCircle, style: "danger", confirm: true },
  ],
  confirmed: [
    { status: "completed", label: "Mark completed", icon: CheckCircle2, style: "primary" },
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
              <div key={index} className="h-24 animate-pulse rounded-lg bg-secondary" />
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
          <div className="divide-y divide-border">
            {visible.map((booking) => (
              <article key={booking.id} className="p-4">
                <div className="flex flex-col gap-4 sm:flex-row">
                  <div className="relative h-20 w-full shrink-0 overflow-hidden rounded-lg bg-secondary sm:h-20 sm:w-28">
                    {booking.equipmentImage ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img src={booking.equipmentImage} alt="" className="size-full object-cover" />
                    ) : (
                      <span className="grid size-full place-items-center text-muted-foreground">
                        <ImageOff className="size-5" />
                      </span>
                    )}
                  </div>

                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-start justify-between gap-2">
                      <div className="min-w-0">
                        <h2 className="truncate font-heading text-[14px] font-semibold">{booking.equipmentName}</h2>
                        <p className="mt-0.5 text-[10.5px] text-muted-foreground">
                          {booking.customerName || "Customer"} · {booking.customerEmail}
                        </p>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <StatusBadge status={booking.bookingStatus} />
                        <StatusBadge status={booking.paymentStatus} />
                      </div>
                    </div>

                    <div className="mt-2 grid gap-x-5 gap-y-1 text-[10.5px] text-muted-foreground sm:grid-cols-2">
                      <span className="flex items-center gap-1">
                        <CalendarDays className="size-3" />
                        {formatDateRange(booking.startDate, booking.endDate)} · Qty {booking.quantity}
                      </span>
                      <span className="flex items-center gap-1">
                        <Phone className="size-3" /> {booking.contactNumber}
                      </span>
                      <span className="flex items-start gap-1 sm:col-span-2">
                        <MapPin className="mt-0.5 size-3 shrink-0" /> {booking.deliveryAddress}
                      </span>
                      {booking.notes && (
                        <span className="sm:col-span-2 text-[10px] italic text-muted-foreground/80">
                          &ldquo;{booking.notes}&rdquo;
                        </span>
                      )}
                    </div>

                    <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-border/70 pt-2.5">
                      <p className="font-heading text-[15px] font-semibold">{formatCurrency(booking.totalAmount)}</p>
                      <div className="flex flex-wrap items-center gap-1.5">
                        {(ACTIONS[booking.bookingStatus] || []).map((action) => (
                          <button
                            key={action.status}
                            type="button"
                            disabled={updating === `${booking.id}:${action.status}`}
                            onClick={() => updateStatus(booking, action.status, action.confirm)}
                            className={`inline-flex h-8 items-center gap-1 rounded-lg px-2.5 text-[10.5px] font-semibold transition disabled:opacity-50 ${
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
                            Rental closed
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
