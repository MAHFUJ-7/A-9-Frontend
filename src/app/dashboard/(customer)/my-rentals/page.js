"use client";

import Link from "next/link";
import { useState } from "react";
import { toast } from "sonner";
import {
  ArrowUpRight,
  CircleDollarSign,
  Clock3,
  ImageOff,
  Package,
  ShoppingBag,
  XCircle,
} from "lucide-react";
import { useApi } from "@/hooks/use-api";
import { authFetch } from "@/lib/client-api";
import { formatCurrency, formatDate, formatDateRange } from "@/lib/format";
import PageHeader from "@/components/dashboard/PageHeader";
import StatCard from "@/components/ui-bits/StatCard";
import StatusBadge from "@/components/ui-bits/StatusBadge";
import { sizedImage } from "@/lib/image";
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
        <div className="space-y-2 rounded-xl border border-border bg-card p-4">
          {Array.from({ length: 4 }).map((_, index) => (
            <div key={index} className="h-14 animate-pulse rounded-lg bg-secondary" />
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
        <div className="overflow-hidden rounded-xl border border-border bg-card">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[860px] text-left text-[12px]">
              <thead>
                <tr className="border-b border-border bg-secondary/40 font-mono text-[8.5px] uppercase tracking-[0.14em] text-muted-foreground">
                  <th className="px-4 py-2.5 font-medium">Equipment</th>
                  <th className="px-4 py-2.5 font-medium">Start date</th>
                  <th className="px-4 py-2.5 font-medium">End date</th>
                  <th className="px-4 py-2.5 font-medium">Booking date</th>
                  <th className="px-4 py-2.5 font-medium">Total amount</th>
                  <th className="px-4 py-2.5 font-medium">Payment status</th>
                  <th className="px-4 py-2.5 font-medium">Booking status</th>
                  <th className="px-4 py-2.5 text-right font-medium">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {bookings.map((booking) => (
                  <tr key={booking.id} className="align-middle transition hover:bg-secondary/25">
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-2.5">
                        <span className="grid size-10 shrink-0 place-items-center overflow-hidden rounded-lg bg-secondary">
                          {booking.equipmentImage ? (
                            // eslint-disable-next-line @next/next/no-img-element
                            <img src={sizedImage(booking.equipmentImage, 160)} alt="" loading="lazy" decoding="async" className="size-full object-cover" />
                          ) : (
                            <ImageOff className="size-4 text-muted-foreground" />
                          )}
                        </span>
                        <div className="min-w-0">
                          <p className="max-w-52 truncate font-medium">{booking.equipmentName}</p>
                          <p className="mt-0.5 font-mono text-[8.5px] uppercase tracking-[0.1em] text-muted-foreground">
                            #{booking.id?.slice(-6)} · qty {booking.quantity}
                          </p>
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-3 text-[11px] text-muted-foreground">{formatDate(booking.startDate)}</td>
                    <td className="px-4 py-3 text-[11px] text-muted-foreground">{formatDate(booking.endDate)}</td>
                    <td className="px-4 py-3 text-[11px] text-muted-foreground">{formatDate(booking.createdAt)}</td>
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
                      <div className="flex items-center justify-end gap-1.5">
                        {booking.bookingStatus === "pending" && (
                          <button
                            type="button"
                            disabled={cancelling === booking.id}
                            onClick={() => cancelBooking(booking)}
                            className="inline-flex h-7 items-center gap-1 rounded-md border border-destructive/25 px-2 text-[10px] font-medium text-destructive transition hover:bg-destructive/10 disabled:opacity-50"
                          >
                            <XCircle className="size-3" />
                            {cancelling === booking.id ? "Cancelling…" : "Cancel"}
                          </button>
                        )}
                        <Link
                          href={`/equipment/${booking.equipmentId}`}
                          className="grid size-7 place-items-center rounded-md border border-border text-muted-foreground transition hover:border-primary/40 hover:text-primary"
                          aria-label="View equipment"
                        >
                          <ArrowUpRight className="size-3" />
                        </Link>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
