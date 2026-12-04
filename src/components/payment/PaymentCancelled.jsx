"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, Ban, RotateCcw } from "lucide-react";
import AmbientBackdrop from "@/components/layout/AmbientBackdrop";

export default function PaymentCancelled() {
  const reduceMotion = useReducedMotion();

  return (
    <div className="relative container-x flex min-h-[70vh] items-center justify-center py-16">
      <AmbientBackdrop />
      <motion.div
        initial={reduceMotion ? false : { opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, ease: "easeOut" }}
        className="w-full max-w-md rounded-2xl border border-border bg-card p-8 text-center"
      >
        <span className="mx-auto grid size-14 place-items-center rounded-2xl border border-amber-500/25 bg-amber-500/10 text-amber-600">
          <Ban className="size-6" />
        </span>
        <h1 className="mt-5 font-heading text-2xl font-semibold">Payment cancelled</h1>
        <p className="mx-auto mt-2 max-w-xs text-[12.5px] leading-6 text-muted-foreground">
          You closed the checkout before paying, so nothing was charged. The booking stays
          unpaid — if the reservation isn&apos;t completed, it will expire and free up the
          equipment for other renters.
        </p>
        <div className="mt-6 flex flex-col gap-2.5 sm:flex-row sm:justify-center">
          <Link
            href="/dashboard/my-rentals"
            className="inline-flex h-10 items-center justify-center gap-2 rounded-lg bg-primary px-4 text-[12.5px] font-semibold text-primary-foreground transition hover:bg-primary/90"
          >
            My rentals
            <ArrowRight className="size-3.5" />
          </Link>
          <Link
            href="/all-equipment"
            className="inline-flex h-10 items-center justify-center gap-2 rounded-lg border border-border bg-card px-4 text-[12.5px] font-medium text-foreground transition hover:border-primary/40"
          >
            <RotateCcw className="size-3.5" />
            Back to catalogue
          </Link>
        </div>
        <p className="mt-5 text-[10.5px] leading-4 text-muted-foreground">
          Money is only charged after Stripe confirms the payment — no funds were taken
          from your card.
        </p>
      </motion.div>
    </div>
  );
}
