"use client";

import { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { CalendarDays, Loader2, Minus, Plus, ShieldCheck, X } from "lucide-react";
import { toast } from "sonner";
import { authFetch } from "@/lib/client-api";
import { formatCurrency, rentalUnitLabel } from "@/lib/format";

function computeUnits(start, end, rentalType) {
  if (!start || !end) return 0;
  const s = new Date(`${start}T00:00:00`);
  const e = new Date(`${end}T00:00:00`);
  if (Number.isNaN(s.getTime()) || Number.isNaN(e.getTime())) return 0;
  const days = Math.ceil((e - s) / 86400000);
  if (days <= 0) return 0;
  if (rentalType === "weekly") return Math.ceil(days / 7);
  if (rentalType === "monthly") return Math.ceil(days / 30);
  return days;
}

const today = () => new Date().toISOString().slice(0, 10);
const tomorrow = () => new Date(Date.now() + 86400000).toISOString().slice(0, 10);

export default function BookingDialog({ open, onClose, item }) {
  const [form, setForm] = useState({
    startDate: today(),
    endDate: tomorrow(),
    quantity: 1,
    contactNumber: "",
    deliveryAddress: "",
    notes: "",
  });
  const [submitting, setSubmitting] = useState(false);

  const units = useMemo(
    () => computeUnits(form.startDate, form.endDate, item.rentalType),
    [form.startDate, form.endDate, item.rentalType],
  );
  const total = units * form.quantity * Number(item.price || 0);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event) => {
      if (event.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKeyDown);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = "";
    };
  }, [open, onClose]);

  const update = (key, value) => setForm((current) => ({ ...current, [key]: value }));

  const submit = async (event) => {
    event.preventDefault();
    if (units <= 0) {
      toast.error("Choose an end date after the start date.");
      return;
    }
    if (!form.contactNumber.trim() || !form.deliveryAddress.trim()) {
      toast.error("Contact number and delivery address are required.");
      return;
    }

    setSubmitting(true);
    try {
      const data = await authFetch("/api/payments/create-checkout-session", {
        method: "POST",
        body: JSON.stringify({
          equipmentId: item.id,
          ...form,
          quantity: Number(form.quantity),
        }),
      });
      if (!data?.url) throw new Error("Stripe checkout could not be created.");
      window.location.assign(data.url);
    } catch (error) {
      toast.error(error.message || "Could not start checkout.");
      setSubmitting(false);
    }
  };

  return (
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 z-[70] flex items-end justify-center p-0 sm:items-center sm:p-4">
          <motion.button
            type="button"
            aria-label="Close booking form"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 cursor-default bg-ink/55 backdrop-blur-sm"
          />
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.99 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.99 }}
            transition={{ duration: 0.22 }}
            role="dialog"
            aria-modal="true"
            aria-labelledby="booking-title"
            className="relative max-h-[92vh] w-full max-w-lg overflow-y-auto rounded-t-2xl border border-border bg-card shadow-2xl sm:rounded-2xl"
          >
            <div className="sticky top-0 z-10 flex items-start justify-between gap-4 border-b border-border bg-card/95 px-5 py-4 backdrop-blur">
              <div>
                <p className="font-mono text-[9px] uppercase tracking-[0.18em] text-primary">Reserve equipment</p>
                <h2 id="booking-title" className="mt-1 font-heading text-lg font-semibold">
                  Book {item.name}
                </h2>
                <p className="mt-0.5 text-[11.5px] text-muted-foreground">
                  {formatCurrency(item.price)} / {rentalUnitLabel(item.rentalType)} · {item.quantity} available
                </p>
              </div>
              <button
                type="button"
                onClick={onClose}
                className="grid size-8 shrink-0 place-items-center rounded-lg border border-border text-muted-foreground transition hover:text-foreground"
                aria-label="Close"
              >
                <X className="size-4" />
              </button>
            </div>

            <form onSubmit={submit} className="space-y-4 p-5">
              <div className="grid gap-3 sm:grid-cols-2">
                <label>
                  <span className="field-label">Start date</span>
                  <input
                    type="date"
                    required
                    min={today()}
                    value={form.startDate}
                    onChange={(event) => {
                      update("startDate", event.target.value);
                      if (event.target.value >= form.endDate) {
                        const next = new Date(`${event.target.value}T00:00:00`);
                        next.setDate(next.getDate() + 1);
                        update("endDate", next.toISOString().slice(0, 10));
                      }
                    }}
                    className="field-input"
                  />
                </label>
                <label>
                  <span className="field-label">End date</span>
                  <input
                    type="date"
                    required
                    min={form.startDate}
                    value={form.endDate}
                    onChange={(event) => update("endDate", event.target.value)}
                    className="field-input"
                  />
                </label>
              </div>

              <div className="flex items-center justify-between rounded-lg border border-border bg-secondary/40 px-3 py-2.5">
                <div>
                  <p className="text-[12px] font-medium">Quantity</p>
                  <p className="text-[10.5px] text-muted-foreground">Max {item.quantity} unit(s)</p>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => update("quantity", Math.max(1, form.quantity - 1))}
                    className="grid size-8 place-items-center rounded-md border border-border bg-card transition hover:border-primary/40 hover:text-primary"
                    aria-label="Decrease quantity"
                  >
                    <Minus className="size-3.5" />
                  </button>
                  <span className="w-7 text-center font-mono text-[13px] font-semibold">{form.quantity}</span>
                  <button
                    type="button"
                    onClick={() => update("quantity", Math.min(item.quantity, form.quantity + 1))}
                    className="grid size-8 place-items-center rounded-md border border-border bg-card transition hover:border-primary/40 hover:text-primary"
                    aria-label="Increase quantity"
                  >
                    <Plus className="size-3.5" />
                  </button>
                </div>
              </div>

              <div className="grid gap-3 sm:grid-cols-2">
                <label>
                  <span className="field-label">Contact number</span>
                  <input
                    required
                    value={form.contactNumber}
                    onChange={(event) => update("contactNumber", event.target.value)}
                    placeholder="+880 17…"
                    className="field-input"
                  />
                </label>
                <label>
                  <span className="field-label">Delivery address</span>
                  <input
                    required
                    value={form.deliveryAddress}
                    onChange={(event) => update("deliveryAddress", event.target.value)}
                    placeholder="Street, city"
                    className="field-input"
                  />
                </label>
              </div>

              <label className="block">
                <span className="field-label">Notes for the owner <span className="text-muted-foreground">(optional)</span></span>
                <textarea
                  rows={2}
                  value={form.notes}
                  onChange={(event) => update("notes", event.target.value)}
                  placeholder="Pickup time, site access, special requirements…"
                  className="field-input h-auto py-2.5"
                />
              </label>

              <div className="rounded-lg border border-border bg-secondary/40 p-3.5">
                <div className="flex items-center justify-between text-[12px] text-muted-foreground">
                  <span>
                    {units || 0} {rentalUnitLabel(item.rentalType)}
                    {units === 1 ? "" : "s"} × {form.quantity} qty
                  </span>
                  <span className="flex items-center gap-1">
                    <CalendarDays className="size-3.5" /> {form.startDate} → {form.endDate}
                  </span>
                </div>
                <div className="mt-2 flex items-center justify-between border-t border-border pt-2">
                  <span className="text-[12px] font-medium">Estimated total</span>
                  <span className="font-heading text-lg font-semibold">{formatCurrency(total)}</span>
                </div>
              </div>

              <button
                type="submit"
                disabled={submitting || item.quantity < 1}
                className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-lg bg-primary text-[13px] font-semibold text-primary-foreground transition hover:bg-primary/90 disabled:opacity-60"
              >
                {submitting ? <Loader2 className="size-4 animate-spin" /> : <ShieldCheck className="size-4" />}
                {submitting ? "Opening secure checkout…" : "Continue to secure checkout"}
              </button>
              <p className="text-center text-[10px] leading-4 text-muted-foreground">
                You&apos;ll be redirected to secure checkout. Payment is only captured after
                checkout is complete.
              </p>
            </form>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
