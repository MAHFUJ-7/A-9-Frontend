"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { motion, useReducedMotion } from "framer-motion";
import {
  AlertTriangle,
  ArrowLeft,
  CalendarDays,
  CreditCard,
  ImageOff,
  Loader2,
  MapPin,
  ReceiptText,
  ShieldCheck,
  Wallet,
} from "lucide-react";
import { toast } from "sonner";
import AmbientBackdrop from "@/components/layout/AmbientBackdrop";
import { sizedImage } from "@/lib/image";
import { authFetch } from "@/lib/client-api";
import { formatCurrency, formatDateRange } from "@/lib/format";

function SummaryRow({ label, value, strong = false }) {
  return (
    <div className="flex items-start justify-between gap-4 border-b border-border/70 py-2.5 last:border-0">
      <span className="text-[11.5px] text-muted-foreground">{label}</span>
      <span className={`text-right text-[12px] ${strong ? "font-heading text-[15px] font-semibold" : "font-medium"}`}>
        {value}
      </span>
    </div>
  );
}

export default function SandboxCheckout({ bookingId }) {
  const router = useRouter();
  const reduceMotion = useReducedMotion();
  const [booking, setBooking] = useState(null);
  const [error, setError] = useState("");
  const [paying, setPaying] = useState(false);

  useEffect(() => {
    if (!bookingId) {
      setError("No booking reference was provided.");
      return;
    }

    let active = true;
    authFetch(`/api/bookings/${bookingId}`)
      .then((data) => {
        if (!active) return;
        if (data?.paymentStatus === "paid") {
          router.replace(`/payment/success?booking_id=${bookingId}&sandbox=1`);
          return;
        }
        setBooking(data);
      })
      .catch((err) => {
        if (!active) return;
        setError(err.message || "Could not load this booking.");
      });

    return () => {
      active = false;
    };
  }, [bookingId, router]);

  const pay = async () => {
    setPaying(true);
    try {
      await authFetch("/api/payments/sandbox-confirm", {
        method: "POST",
        body: JSON.stringify({ bookingId }),
      });
      router.replace(`/payment/success?booking_id=${bookingId}&sandbox=1`);
    } catch (err) {
      toast.error(err.message || "Could not complete the sandbox payment.");
      setPaying(false);
    }
  };

  if (error) {
    return (
      <div className="relative container-x flex min-h-[70vh] items-center justify-center py-16">
        <AmbientBackdrop />
        <div className="w-full max-w-md rounded-2xl border border-border bg-card p-8 text-center">
          <span className="mx-auto grid size-14 place-items-center rounded-2xl border border-amber-500/25 bg-amber-500/10 text-amber-600">
            <AlertTriangle className="size-6" />
          </span>
          <h1 className="mt-5 font-heading text-2xl font-semibold">Checkout unavailable</h1>
          <p className="mx-auto mt-2 max-w-xs text-[12.5px] leading-6 text-muted-foreground">{error}</p>
          <Link
            href="/dashboard/my-rentals"
            className="mt-6 inline-flex h-10 items-center justify-center gap-2 rounded-lg bg-primary px-4 text-[12.5px] font-semibold text-primary-foreground transition hover:bg-primary/90"
          >
            <ArrowLeft className="size-3.5" /> Back to my rentals
          </Link>
        </div>
      </div>
    );
  }

  if (!booking) {
    return (
      <div className="relative container-x flex min-h-[70vh] items-center justify-center py-16">
        <AmbientBackdrop />
        <div className="w-full max-w-md rounded-2xl border border-border bg-card p-8 text-center">
          <span className="mx-auto grid size-14 place-items-center rounded-2xl bg-primary/12 text-primary">
            <Loader2 className="size-6 animate-spin" />
          </span>
          <h1 className="mt-5 font-heading text-2xl font-semibold">Loading your reservation</h1>
          <p className="mx-auto mt-2 max-w-xs text-[12.5px] leading-6 text-muted-foreground">
            Fetching the booking details from the rental API.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="relative container-x py-12 lg:py-16">
      <AmbientBackdrop />
      <motion.div
        initial={reduceMotion ? false : { opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35, ease: "easeOut" }}
        className="mx-auto max-w-xl"
      >
        <div className="mb-5 text-center">
          <p className="font-mono text-[9.5px] uppercase tracking-[0.22em] text-primary">Sandbox checkout</p>
          <h1 className="display mt-2 text-3xl leading-[1.05] sm:text-4xl">Confirm your reservation.</h1>
          <p className="mx-auto mt-2 max-w-md text-[12.5px] leading-6 text-muted-foreground">
            Card processing is disabled on this deployment, so this booking uses the built-in
            sandbox. No card is charged and no real money moves.
          </p>
        </div>

        <div className="overflow-hidden rounded-2xl border border-border bg-card">
          <div className="flex items-center gap-2 border-b border-border px-5 py-3.5">
            <ReceiptText className="size-3.5 text-primary" />
            <p className="font-mono text-[9px] uppercase tracking-[0.16em] text-muted-foreground">
              Booking #{String(booking.id || "").slice(-8)}
            </p>
          </div>

          <div className="flex flex-col gap-4 border-b border-border p-5 sm:flex-row">
            <div className="relative h-28 w-full shrink-0 overflow-hidden rounded-lg bg-secondary sm:w-36">
              {booking.equipmentImage ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={sizedImage(booking.equipmentImage, 160)} alt="" loading="lazy" decoding="async" className="size-full object-cover" />
              ) : (
                <span className="grid size-full place-items-center text-muted-foreground">
                  <ImageOff className="size-6" />
                </span>
              )}
            </div>
            <div className="min-w-0 flex-1">
              <p className="font-mono text-[8.5px] uppercase tracking-[0.14em] text-primary">
                {booking.category || "Equipment"}
              </p>
              <h2 className="mt-1 font-heading text-lg font-semibold">{booking.equipmentName}</h2>
              <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-[11px] text-muted-foreground">
                <span className="flex items-center gap-1">
                  <CalendarDays className="size-3" />
                  {formatDateRange(booking.startDate, booking.endDate)}
                </span>
                <span>Qty {booking.quantity}</span>
                <span>
                  {booking.rentalUnits} rental unit{booking.rentalUnits === 1 ? "" : "s"}
                </span>
              </div>
              {booking.deliveryAddress && (
                <p className="mt-1.5 flex items-start gap-1 text-[10.5px] leading-4 text-muted-foreground">
                  <MapPin className="mt-0.5 size-3 shrink-0" /> {booking.deliveryAddress}
                </p>
              )}
            </div>
          </div>

          <div className="px-5 py-3">
            <SummaryRow label="Rental subtotal" value={formatCurrency(booking.totalAmount)} />
            <SummaryRow label="Service fee" value="$0.00" />
            <SummaryRow label="Amount due" value={formatCurrency(booking.totalAmount)} strong />
          </div>

          <div className="mx-5 mb-5 rounded-lg border border-amber-500/25 bg-amber-500/10 p-3.5">
            <p className="flex items-start gap-2 text-[11px] leading-5 text-amber-700 dark:text-amber-300">
              <AlertTriangle className="mt-0.5 size-3.5 shrink-0" />
              Sandbox mode: card processing is disabled on this deployment, so this step
              records the payment locally without charging a card. The booking, receipt and
              owner workflow are identical to a real payment.
            </p>
          </div>

          <div className="px-5 pb-5">
            <button
              type="button"
              onClick={pay}
              disabled={paying}
              className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-lg bg-primary text-[13px] font-semibold text-primary-foreground transition hover:bg-primary/90 disabled:opacity-60"
            >
              {paying ? <Loader2 className="size-4 animate-spin" /> : <Wallet className="size-4" />}
              {paying ? "Recording sandbox payment…" : `Pay ${formatCurrency(booking.totalAmount)} in sandbox`}
            </button>
            <div className="mt-3 flex items-center justify-between gap-3">
              <Link
                href="/dashboard/my-rentals"
                className="inline-flex items-center gap-1.5 text-[11.5px] font-medium text-muted-foreground transition hover:text-foreground"
              >
                <ArrowLeft className="size-3.5" /> Cancel
              </Link>
              <span className="flex items-center gap-1.5 text-[10.5px] text-muted-foreground">
                <ShieldCheck className="size-3.5 text-primary" />
                <CreditCard className="size-3.5" /> No card required
              </span>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
