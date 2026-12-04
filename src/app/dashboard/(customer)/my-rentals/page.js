"use client";

import Link from "next/link";
import { useState } from "react";
import { toast } from "sonner";
import {
  ArrowUpRight,
  CalendarDays,
  CircleDollarSign,
  Clock3,
  ImageOff,
  Package,
  ShoppingBag,
  XCircle,
} from "lucide-react";
import { useApi } from "@/hooks/use-api";
import { authFetch } from "@/lib/client-api";
import { formatCurrency, formatDateRange } from "@/lib/format";
import PageHeader from "@/components/dashboard/PageHeader";
import StatCard from "@/components/ui-bits/StatCard";
import StatusBadge from "@/components/ui-bits/StatusBadge";
import EmptyState, { EmptyStateLink } from "@/components/ui-bits/EmptyState";
import { BRAND_MUTED as COLOR_MUTED, BRAND_ORANGE as COLOR_BRAND } from "@/lib/colors";

export default function MyRentalsPage() {
  const { data, loading, error, refetch } = useApi("/api/bookings/my");
  const [cancelling, setCancelling] = useState(null);
  const bookings = Array.isArray(data) ? data : [];

  const active = bookings.filter((booking) => ["pending", "confirmed"].includes(booking.bookingStatus));
  const paidTotal = bookings
    .filter((booking) => booking.paymentStatus === "paid")
    .reduce((sum, booking) => sum + Number(booking.totalAmount || 0), 0);

  const cancelBooking = async (booking) => {
    const { default: Swal } = await import("sweetalert2");
    const confirmation = await Swal.fire({
      title: "Cancel this rental?",
      text: `${booking.equipmentName} — ${formatDateRange(booking.startDate, booking.endDate)}`,
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: "Yes, cancel it",
      cancelButtonText: "Keep booking",
      confirmButtonColor: COLOR_BRAND,
      cancelButtonColor: COLOR_MUTED,
      background: "var(--card)",
      color: "var(--foreground)",
    });
    if (!confirmation.isConfirmed) return;

    setCancelling(booking.id);
    try {
      await authFetch(`/api/bookings/${booking.id}/status`, {
        method: "PATCH",
        body: JSON.stringify({ status: "cancelled" }),
      });
      toast.success("Booking cancelled.");
      refetch();
    } catch (err) {
      toast.error(err.message || "Could not cancel the booking.");
    } finally {
      setCancelling(null);
    }
  };

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Customer dashboard"
        title="My rentals"
        description="Track every booking, payment status and upcoming handover in one place."
        actions={
          <Link
            href="/all-equipment"
            className="inline-flex h-9 items-center gap-1.5 rounded-lg bg-primary px-4 text-[12px] font-semibold text-primary-foreground transition hover:bg-primary/90"
          >
            Browse equipment <ArrowUpRight className="size-3.5" />
          </Link>
        }
      />

      <div className="grid gap-4 sm:grid-cols-3">
        <StatCard label="Total bookings" value={bookings.length} hint="Across all equipment" icon={ShoppingBag} />
        <StatCard label="Active rentals" value={active.length} hint="Pending or confirmed" icon={Clock3} />
        <StatCard label="Paid to date" value={formatCurrency(paidTotal)} hint="Completed Stripe payments" icon={CircleDollarSign} />
      </div>

      {loading ? (
        <div className="space-y-3">
          {Array.from({ length: 3 }).map((_, index) => (
            <div key={index} className="h-40 animate-pulse rounded-xl border border-border bg-card" />
          ))}
        </div>
      ) : error ? (
        <EmptyState
          icon={XCircle}
          title="Could not load your rentals"
          description={error.message || "Please refresh the page and try again."}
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
      ) : bookings.length === 0 ? (
        <EmptyState
          icon={Package}
          title="No rentals yet"
          description="When you book equipment, the rental, payment status and owner details will appear here."
          action={<EmptyStateLink href="/all-equipment">Find equipment</EmptyStateLink>}
        />
      ) : (
        <div className="space-y-3">
          {bookings.map((booking) => (
            <article key={booking.id} className="overflow-hidden rounded-xl border border-border bg-card">
              <div className="flex flex-col sm:flex-row">
                <div className="relative h-32 w-full shrink-0 bg-secondary sm:h-auto sm:w-40">
                  {booking.equipmentImage ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={booking.equipmentImage} alt="" className="size-full object-cover" />
                  ) : (
                    <span className="grid size-full place-items-center text-muted-foreground">
                      <ImageOff className="size-6" />
                    </span>
                  )}
                </div>
                <div className="min-w-0 flex-1 p-4">
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <div className="min-w-0">
                      <p className="font-mono text-[8.5px] uppercase tracking-[0.14em] text-muted-foreground">
                        {booking.category || "Equipment"} · #{booking.id?.slice(-6)}
                      </p>
                      <h2 className="mt-1 truncate font-heading text-[15px] font-semibold">{booking.equipmentName}</h2>
                      <p className="mt-1 flex items-center gap-1 text-[11px] text-muted-foreground">
                        <CalendarDays className="size-3" />
                        {formatDateRange(booking.startDate, booking.endDate)} · Qty {booking.quantity}
                      </p>
                    </div>
                    <div className="flex flex-wrap items-center gap-1.5">
                      <StatusBadge status={booking.bookingStatus} />
                      <StatusBadge status={booking.paymentStatus} />
                    </div>
                  </div>

                  <div className="mt-4 flex flex-wrap items-end justify-between gap-3 border-t border-border pt-3">
                    <div className="flex flex-wrap gap-x-5 gap-y-1 text-[10.5px] text-muted-foreground">
                      <span>
                        Owner: <span className="text-foreground">{booking.ownerName || "Verified owner"}</span>
                      </span>
                      <span>
                        Delivery: <span className="text-foreground">{booking.deliveryAddress}</span>
                      </span>
                    </div>
                    <div className="flex items-center gap-3">
                      <div className="text-right">
                        <p className="font-mono text-[8.5px] uppercase tracking-[0.12em] text-muted-foreground">Total</p>
                        <p className="font-heading text-[16px] font-semibold">{formatCurrency(booking.totalAmount)}</p>
                      </div>
                      <Link
                        href={`/equipment/${booking.equipmentId}`}
                        className="grid size-8 place-items-center rounded-lg border border-border text-muted-foreground transition hover:border-primary/40 hover:text-primary"
                        aria-label="View equipment"
                      >
                        <ArrowUpRight className="size-3.5" />
                      </Link>
                      {booking.bookingStatus === "pending" && (
                        <button
                          type="button"
                          disabled={cancelling === booking.id}
                          onClick={() => cancelBooking(booking)}
                          className="inline-flex h-8 items-center gap-1 rounded-lg border border-destructive/25 px-2.5 text-[11px] font-medium text-destructive transition hover:bg-destructive/10 disabled:opacity-50"
                        >
                          <XCircle className="size-3.5" />
                          {cancelling === booking.id ? "Cancelling…" : "Cancel"}
                        </button>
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
  );
}
