"use client";

import { useMemo, useState } from "react";
import { toast } from "sonner";
import {
  CalendarDays,
  CircleDollarSign,
  ClipboardList,
  Loader2,
  Search,
  Trash2,
  Users,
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
const STATUSES = ["pending", "confirmed", "completed", "cancelled"];

export default function AllRentalsPage() {
  const { data, loading, error, refetch } = useApi("/api/bookings/admin/all");
  const [tab, setTab] = useState("all");
  const [search, setSearch] = useState("");
  const [busy, setBusy] = useState(null);
  const bookings = useMemo(() => (Array.isArray(data) ? data : []), [data]);

  const counts = {
    pending: bookings.filter((booking) => booking.bookingStatus === "pending").length,
    confirmed: bookings.filter((booking) => booking.bookingStatus === "confirmed").length,
    completed: bookings.filter((booking) => booking.bookingStatus === "completed").length,
    cancelled: bookings.filter((booking) => booking.bookingStatus === "cancelled").length,
  };
  const revenue = bookings
    .filter((booking) => booking.paymentStatus === "paid")
    .reduce((sum, booking) => sum + Number(booking.totalAmount || 0), 0);

  const visible = useMemo(() => {
    const term = search.trim().toLowerCase();
    return bookings.filter((booking) => {
      const matchesTab = tab === "all" || booking.bookingStatus === tab;
      const matchesSearch =
        !term ||
        booking.equipmentName?.toLowerCase().includes(term) ||
        booking.customerEmail?.toLowerCase().includes(term) ||
        booking.ownerEmail?.toLowerCase().includes(term) ||
        booking.id?.toLowerCase().includes(term);
      return matchesTab && matchesSearch;
    });
  }, [bookings, tab, search]);

  const updateStatus = async (booking, status) => {
    if (status === booking.bookingStatus) return;
    setBusy(`${booking.id}:status`);
    try {
      await authFetch(`/api/bookings/${booking.id}/status`, {
        method: "PATCH",
        body: JSON.stringify({ status }),
      });
      toast.success("Booking status updated.");
      refetch();
    } catch (err) {
      toast.error(err.message || "Could not update the booking.");
    } finally {
      setBusy(null);
    }
  };

  const remove = async (booking) => {
    const { default: Swal } = await import("sweetalert2");
    const confirmation = await Swal.fire({
      title: "Delete this booking?",
      text: `${booking.equipmentName} — ${booking.customerEmail}. This removes the rental record permanently.`,
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: "Delete booking",
      cancelButtonText: "Keep it",
      confirmButtonColor: COLOR_BRAND,
      cancelButtonColor: COLOR_MUTED,
      background: "var(--card)",
      color: "var(--foreground)",
    });
    if (!confirmation.isConfirmed) return;

    setBusy(`${booking.id}:delete`);
    try {
      await authFetch(`/api/bookings/${booking.id}`, { method: "DELETE" });
      toast.success("Booking deleted.");
      refetch();
    } catch (err) {
      toast.error(err.message || "Could not delete the booking.");
    } finally {
      setBusy(null);
    }
  };

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Admin dashboard"
        title="All rentals"
        description="Oversee every booking, payment state and handover across the marketplace."
      />

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard label="Total bookings" value={bookings.length} hint="Platform-wide" icon={ClipboardList} />
        <StatCard label="Paid revenue" value={formatCurrency(revenue)} hint="Stripe-confirmed payments" icon={CircleDollarSign} tone="dark" />
        <StatCard label="Pending" value={counts.pending} hint="Awaiting owner action" icon={CalendarDays} />
        <StatCard label="Completed" value={counts.completed} hint="Closed rentals" icon={Users} />
      </div>

      <div className="rounded-xl border border-border bg-card">
        <div className="flex flex-col gap-3 border-b border-border p-4 sm:flex-row sm:items-center sm:justify-between">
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
              placeholder="Search equipment, customer…"
              className="h-8 w-full bg-transparent text-[11.5px] outline-none sm:w-60"
            />
          </label>
        </div>

        {loading ? (
          <div className="space-y-2 p-4">
            {Array.from({ length: 5 }).map((_, index) => (
              <div key={index} className="h-16 animate-pulse rounded-lg bg-secondary" />
            ))}
          </div>
        ) : error ? (
          <div className="p-6">
            <EmptyState
              icon={XCircle}
              compact
              title="Could not load rentals"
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
            <EmptyState icon={ClipboardList} compact title="No rentals in this view" description="Try another status tab or clear the search." />
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[900px] text-left text-[12px]">
              <thead>
                <tr className="border-b border-border bg-secondary/40 font-mono text-[8.5px] uppercase tracking-[0.14em] text-muted-foreground">
                  <th className="px-4 py-2.5 font-medium">Equipment</th>
                  <th className="px-4 py-2.5 font-medium">Customer</th>
                  <th className="px-4 py-2.5 font-medium">Owner</th>
                  <th className="px-4 py-2.5 font-medium">Dates</th>
                  <th className="px-4 py-2.5 font-medium">Amount</th>
                  <th className="px-4 py-2.5 font-medium">Payment status</th>
                  <th className="px-4 py-2.5 font-medium">Booking status</th>
                  <th className="px-4 py-2.5 text-right font-medium">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {visible.map((booking) => (
                  <tr key={booking.id} className="align-top transition hover:bg-secondary/25">
                    <td className="px-4 py-3">
                      <p className="max-w-48 truncate font-medium">{booking.equipmentName}</p>
                      <p className="mt-0.5 font-mono text-[8.5px] uppercase tracking-[0.1em] text-muted-foreground">
                        #{booking.id?.slice(-6)} · qty {booking.quantity}
                      </p>
                    </td>
                    <td className="px-4 py-3">
                      <p className="max-w-44 truncate">{booking.customerName || "Customer"}</p>
                      <p className="max-w-44 truncate text-[10px] text-muted-foreground">{booking.customerEmail}</p>
                      <p className="mt-0.5 text-[10px] text-muted-foreground">{booking.contactNumber}</p>
                    </td>
                    <td className="px-4 py-3">
                      <p className="max-w-40 truncate">{booking.ownerName || "Owner"}</p>
                      <p className="max-w-40 truncate text-[10px] text-muted-foreground">{booking.ownerEmail}</p>
                    </td>
                    <td className="px-4 py-3 text-[10.5px] text-muted-foreground">
                      {formatDateRange(booking.startDate, booking.endDate)}
                    </td>
                    <td className="px-4 py-3">
                      <p className="font-heading text-[13px] font-semibold">{formatCurrency(booking.totalAmount)}</p>
                    </td>
                    <td className="px-4 py-3">
                      <StatusBadge status={booking.paymentStatus} />
                    </td>
                    <td className="px-4 py-3">
                      <StatusBadge status={booking.bookingStatus} />
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex items-center justify-end gap-1.5">
                        <select
                          value={booking.bookingStatus || "pending"}
                          disabled={busy === `${booking.id}:status`}
                          onChange={(event) => updateStatus(booking, event.target.value)}
                          className="h-8 rounded-md border border-input bg-background px-2 text-[10.5px] capitalize outline-none focus:border-primary disabled:opacity-50"
                        >
                          {STATUSES.map((status) => (
                            <option key={status} value={status} className="capitalize">
                              {status}
                            </option>
                          ))}
                        </select>
                        {busy === `${booking.id}:status` && <Loader2 className="size-3 animate-spin text-primary" />}
                        <button
                          type="button"
                          disabled={Boolean(busy)}
                          onClick={() => remove(booking)}
                          className="inline-grid size-7 place-items-center rounded-md border border-destructive/20 text-destructive transition hover:bg-destructive/10 disabled:opacity-40"
                          aria-label="Delete booking"
                        >
                          {busy === `${booking.id}:delete` ? (
                            <Loader2 className="size-3 animate-spin" />
                          ) : (
                            <Trash2 className="size-3" />
                          )}
                        </button>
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
