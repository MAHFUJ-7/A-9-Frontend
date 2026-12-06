"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowRight,
  CalendarDays,
  CheckCircle2,
  Clock3,
  ImageOff,
  Loader2,
  Mail,
  MapPin,
  ReceiptText,
  ShieldCheck,
  XCircle,
} from "lucide-react";
import AmbientBackdrop from "@/components/layout/AmbientBackdrop";
import { authFetch } from "@/lib/client-api";
import { sizedImage } from "@/lib/image";
import { formatCurrency, formatDateRange } from "@/lib/format";

function ReceiptRow({ label, value, strong = false }) {
  return (
    <div className="flex items-start justify-between gap-4 border-b border-border/70 py-2.5 last:border-0">
      <span className="text-[11.5px] text-muted-foreground">{label}</span>
      <span className={`text-right text-[12px] ${strong ? "font-heading text-[15px] font-semibold" : "font-medium"}`}>
        {value}
      </span>
    </div>
  );
}

function PaymentSuccess({ sessionId, bookingId, sandbox }) {
  const reduceMotion = useReducedMotion();
  const [state, setState] = useState({
    status: sessionId ? "confirming" : bookingId ? "loading" : "missing",
    booking: null,
    message: "",
  });
  const started = useRef(false);

  useEffect(() => {
    if ((!sessionId && !bookingId) || started.current) return;
    started.current = true;

    let active = true;

    const request = sessionId
      ? authFetch("/api/payments/confirm", {
          method: "POST",
          body: JSON.stringify({ sessionId }),
        })
      : authFetch(`/api/bookings/${bookingId}`).then((booking) => {
          if (booking?.paymentStatus !== "paid") {
            throw new Error("This booking has not been paid yet.");
          }
          return { booking, alreadyProcessed: true };
        });

    request
      .then((result) => {
        if (!active) return;
        setState({
          status: "paid",
          booking: result?.booking || null,
          message: sessionId
            ? result?.alreadyProcessed
              ? "Payment was already confirmed — everything is in order."
              : "Payment confirmed and your booking is locked in."
            : "The sandbox payment was recorded and your booking is locked in.",
        });
      })
      .catch((error) => {
        if (!active) return;
        setState({
          status: "error",
          booking: null,
          message: error.message || "We could not confirm this payment yet.",
        });
      });

    return () => {
      active = false;
    };
  }, [sessionId, bookingId]);

  if (state.status === "confirming" || state.status === "loading") {
    const sandboxFlow = !sessionId && Boolean(bookingId);
    return (
      <div className="relative container-x flex min-h-[60vh] items-center justify-center py-16">
        <AmbientBackdrop />
        <div className="w-full max-w-md rounded-2xl border border-border bg-card p-8 text-center">
          <span className="mx-auto grid size-14 place-items-center rounded-2xl bg-primary/12 text-primary">
            <Loader2 className="size-6 animate-spin" />
          </span>
          <h1 className="mt-5 font-heading text-2xl font-semibold">
            {sandboxFlow ? "Loading your receipt" : "Confirming your payment"}
          </h1>
          <p className="mx-auto mt-2 max-w-xs text-[12.5px] leading-6 text-muted-foreground">
            {sandboxFlow
              ? "The sandbox payment is recorded. We're loading your booking receipt now."
              : "Stripe is completing the charge and we're writing your booking record. This usually takes a few seconds — please keep this tab open."}
          </p>
          <div className="mt-6 space-y-2">
            <div className="h-2 animate-pulse rounded-full bg-secondary" />
            <div className="mx-auto h-2 w-2/3 animate-pulse rounded-full bg-secondary" />
          </div>
        </div>
      </div>
    );
  }

  if (state.status === "missing" || state.status === "error") {
    const missing = state.status === "missing";
    return (
      <div className="relative container-x py-16">
        <AmbientBackdrop />
        <div className="mx-auto max-w-lg rounded-2xl border border-border bg-card p-8 text-center">
          <span className="mx-auto grid size-14 place-items-center rounded-2xl border border-amber-500/25 bg-amber-500/10 text-amber-600">
            {missing ? <ReceiptText className="size-6" /> : <XCircle className="size-6" />}
          </span>
          <h1 className="mt-5 font-heading text-2xl font-semibold">
            {missing ? "No checkout session found" : "Payment confirmation pending"}
          </h1>
          <p className="mx-auto mt-2 max-w-md text-[12.5px] leading-6 text-muted-foreground">
            {missing
              ? "This page needs the Stripe session reference. Open My Rentals to check the payment status of your booking."
              : state.message}
          </p>
          {!missing && (
            <div className="mt-5 rounded-lg border border-dashed border-border bg-secondary/30 p-3.5 text-left">
              <p className="flex items-start gap-2 text-[11px] leading-5 text-muted-foreground">
                <ShieldCheck className="mt-0.5 size-3.5 shrink-0 text-primary" />
                The checkout has already been submitted. If the status looks wrong,
                refresh this page in a moment or contact support with your booking ID —
                we&apos;ll reconcile it manually.
              </p>
            </div>
          )}
          <div className="mt-6 flex flex-wrap justify-center gap-2">
            <Link
              href="/dashboard/my-rentals"
              className="inline-flex h-10 items-center gap-1.5 rounded-lg bg-primary px-4 text-[12.5px] font-semibold text-primary-foreground transition hover:bg-primary/90"
            >
              Go to my rentals <ArrowRight className="size-3.5" />
            </Link>
            <a
              href="mailto:hello@rentforge.io"
              className="inline-flex h-10 items-center gap-1.5 rounded-lg border border-border px-4 text-[12.5px] font-semibold transition hover:border-primary/40 hover:text-primary"
            >
              <Mail className="size-3.5" /> Contact support
            </a>
          </div>
        </div>
      </div>
    );
  }

  const booking = state.booking || {};
  const bookedOn = booking.paidAt || booking.updatedAt || booking.createdAt;
  const viaSandbox = sandbox || booking.paymentProvider === "sandbox";

  return (
    <div className="relative container-x py-12 lg:py-16">
      <AmbientBackdrop />
      <div className="mx-auto max-w-3xl">
        <div className="text-center">
          <motion.span
            initial={{ scale: reduceMotion ? 1 : 0.7, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ type: "spring", stiffness: 260, damping: 18 }}
            className="mx-auto grid size-16 place-items-center rounded-2xl bg-emerald-500/12 text-emerald-600"
          >
            <CheckCircle2 className="size-8" />
          </motion.span>
          <p className="mt-5 font-mono text-[9.5px] uppercase tracking-[0.22em] text-emerald-600">
            Payment successful
          </p>
          <h1 className="display mt-2 text-3xl leading-[1.05] sm:text-4xl">
            You&apos;re booked and ready to go.
          </h1>
          <p className="mx-auto mt-3 max-w-xl text-[13px] leading-6 text-muted-foreground">
            {state.message} Your contact details are now available to the owner for the
            handover.
          </p>
        </div>

        <div className="mt-8 overflow-hidden rounded-2xl border border-border bg-card">
          <div className="flex items-center justify-between gap-3 border-b border-border px-5 py-3.5">
            <div>
              <p className="font-mono text-[8.5px] uppercase tracking-[0.16em] text-muted-foreground">Rental receipt</p>
              <p className="mt-0.5 font-mono text-[10px] text-muted-foreground">
                #{String(booking.id || "").slice(-8) || "pending"}
              </p>
            </div>
            <span className="rounded-full bg-emerald-500/12 px-2.5 py-1 font-mono text-[9px] uppercase tracking-[0.14em] text-emerald-600 ring-1 ring-inset ring-emerald-500/25">
              Paid
            </span>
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
              <h2 className="mt-1 font-heading text-lg font-semibold">{booking.equipmentName || "Your rental"}</h2>
              <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-[11px] text-muted-foreground">
                <span className="flex items-center gap-1">
                  <CalendarDays className="size-3" />
                  {booking.startDate && booking.endDate
                    ? formatDateRange(booking.startDate, booking.endDate)
                    : viaSandbox
                      ? "Dates confirmed at checkout"
                      : "Dates confirmed in Stripe"}
                </span>
                {booking.quantity && <span>Qty {booking.quantity}</span>}
                {booking.rentalUnits && <span>{booking.rentalUnits} rental unit(s)</span>}
              </div>
              {booking.deliveryAddress && (
                <p className="mt-1.5 flex items-start gap-1 text-[10.5px] leading-4 text-muted-foreground">
                  <MapPin className="mt-0.5 size-3 shrink-0" /> {booking.deliveryAddress}
                </p>
              )}
            </div>
          </div>

          <div className="grid gap-x-8 px-5 py-3 sm:grid-cols-2">
            <div>
              <ReceiptRow label="Rental subtotal" value={formatCurrency(booking.totalAmount)} />
              <ReceiptRow label="Service fee" value="$0.00" />
              <ReceiptRow label="Amount paid" value={formatCurrency(booking.totalAmount)} strong />
            </div>
            <div>
              <ReceiptRow label="Owner" value={booking.ownerName || "Verified owner"} />
              <ReceiptRow
                label="Payment method"
                value={viaSandbox ? "Sandbox checkout" : "Stripe Checkout"}
              />
              <ReceiptRow
                label="Confirmed"
                value={
                  bookedOn
                    ? new Date(bookedOn).toLocaleString("en-US", {
                        month: "short",
                        day: "numeric",
                        hour: "numeric",
                        minute: "2-digit",
                      })
                    : "Just now"
                }
              />
            </div>
          </div>

          <div className="mx-5 mb-5 rounded-lg border border-dashed border-border bg-secondary/30 p-3.5">
            <p className="flex items-center gap-1.5 font-mono text-[8.5px] uppercase tracking-[0.16em] text-muted-foreground">
              <Clock3 className="size-3 text-primary" /> What happens next
            </p>
            <div className="mt-2 grid gap-2 sm:grid-cols-3">
              {[
                "Owner confirms the handover details.",
                "You coordinate pickup or delivery.",
                "Leave a review after the rental.",
              ].map((line, index) => (
                <p key={line} className="flex gap-1.5 text-[10.5px] leading-4 text-muted-foreground">
                  <span className="font-mono text-[9px] text-primary">0{index + 1}</span> {line}
                </p>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-6 flex flex-col items-center justify-between gap-3 sm:flex-row">
          <p className="flex items-center gap-1.5 text-[11px] text-muted-foreground">
            <ShieldCheck className="size-3.5 text-primary" />
            Your receipt is saved with this booking and in My Rentals.
          </p>
          <div className="flex flex-wrap gap-2">
            <Link
              href="/dashboard/my-rentals"
              className="inline-flex h-10 items-center gap-1.5 rounded-lg bg-primary px-4 text-[12.5px] font-semibold text-primary-foreground transition hover:bg-primary/90"
            >
              View my rentals <ArrowRight className="size-3.5" />
            </Link>
            {booking.equipmentId && (
              <Link
                href={`/equipment/${booking.equipmentId}`}
                className="inline-flex h-10 items-center rounded-lg border border-border px-4 text-[12.5px] font-semibold transition hover:border-primary/40 hover:text-primary"
              >
                Back to equipment
              </Link>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default PaymentSuccess;
