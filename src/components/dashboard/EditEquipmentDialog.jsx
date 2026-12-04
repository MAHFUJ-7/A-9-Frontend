"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Loader2, Save, X } from "lucide-react";
import { toast } from "sonner";
import { CATEGORIES, CONDITIONS, RENTAL_TYPES } from "@/lib/categories";
import { authFetch } from "@/lib/client-api";

const STATUSES = ["pending", "approved", "rejected"];

export default function EditEquipmentDialog({ open, onClose, item, onSaved, canModerate = false }) {
  const [form, setForm] = useState(null);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (item) {
      setForm({
        name: item.name || "",
        price: String(item.price ?? ""),
        quantity: String(item.quantity ?? 1),
        rentalType: item.rentalType || "daily",
        condition: item.condition || "Excellent",
        category: item.category || "",
        location: item.location || "",
        description: item.description || "",
        terms: item.terms || "",
        brand: item.brand || "",
        model: item.model || "",
        image: item.image || "",
        status: item.status || "pending",
      });
    }
  }, [item]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event) => {
      if (event.key === "Escape") onClose?.();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open, onClose]);

  if (!form) return null;

  const update = (key, value) => setForm((current) => ({ ...current, [key]: value }));

  const submit = async (event) => {
    event.preventDefault();
    if (Number(form.price) <= 0) {
      toast.error("Price must be greater than zero.");
      return;
    }
    if (Number(form.quantity) < 0) {
      toast.error("Quantity cannot be negative.");
      return;
    }
    setSaving(true);
    try {
      const payload = {
        ...form,
        price: Number(form.price),
        quantity: Number(form.quantity),
      };
      // Only admins may change the moderation status; owners resubmit by editing.
      if (!canModerate) delete payload.status;
      await authFetch(`/api/equipment/${item.id}`, {
        method: "PATCH",
        body: JSON.stringify(payload),
      });
      toast.success("Listing updated.");
      onSaved?.();
      onClose();
    } catch (err) {
      toast.error(err.message || "Could not update the listing.");
    } finally {
      setSaving(false);
    }
  };

  return (
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 z-[70] flex items-end justify-center p-0 sm:items-center sm:p-4">
          <motion.button
            type="button"
            aria-label="Close edit dialog"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 cursor-default bg-ink/55 backdrop-blur-sm"
          />
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 16 }}
            transition={{ duration: 0.2 }}
            role="dialog"
            aria-modal="true"
            className="relative max-h-[92vh] w-full max-w-lg overflow-y-auto rounded-t-2xl border border-border bg-card shadow-2xl sm:rounded-2xl"
          >
            <div className="sticky top-0 z-10 flex items-start justify-between gap-3 border-b border-border bg-card/95 px-5 py-4 backdrop-blur">
              <div>
                <p className="font-mono text-[9px] uppercase tracking-[0.16em] text-primary">
                  {canModerate ? "Moderate listing" : "Edit listing"}
                </p>
                <h2 className="mt-1 font-heading text-lg font-semibold">{item.name}</h2>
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
              {!canModerate && item.status === "rejected" && (
                <div className="rounded-lg border border-amber-500/25 bg-amber-500/10 px-3 py-2 text-[11px] text-amber-700 dark:text-amber-400">
                  Saving this listing resubmits it for admin approval.
                </div>
              )}

              <label className="block">
                <span className="field-label">Name</span>
                <input
                  required
                  value={form.name}
                  onChange={(event) => update("name", event.target.value)}
                  className="field-input"
                />
              </label>

              <div className="grid gap-3 sm:grid-cols-2">
                <label>
                  <span className="field-label">Rate (USD)</span>
                  <input
                    type="number"
                    min="0.01"
                    step="0.01"
                    required
                    value={form.price}
                    onChange={(event) => update("price", event.target.value)}
                    className="field-input"
                  />
                </label>
                <label>
                  <span className="field-label">Quantity</span>
                  <input
                    type="number"
                    min="0"
                    step="1"
                    required
                    value={form.quantity}
                    onChange={(event) => update("quantity", event.target.value)}
                    className="field-input"
                  />
                </label>
                <label>
                  <span className="field-label">Rate period</span>
                  <select
                    value={form.rentalType}
                    onChange={(event) => update("rentalType", event.target.value)}
                    className="field-input"
                  >
                    {RENTAL_TYPES.map((type) => (
                      <option key={type.value} value={type.value}>
                        {type.label}
                      </option>
                    ))}
                  </select>
                </label>
                <label>
                  <span className="field-label">Condition</span>
                  <select
                    value={form.condition}
                    onChange={(event) => update("condition", event.target.value)}
                    className="field-input"
                  >
                    {CONDITIONS.map((condition) => (
                      <option key={condition} value={condition}>
                        {condition}
                      </option>
                    ))}
                  </select>
                </label>
                <label>
                  <span className="field-label">Category</span>
                  <select
                    value={form.category}
                    onChange={(event) => update("category", event.target.value)}
                    className="field-input"
                  >
                    <option value="">Select category</option>
                    {CATEGORIES.map((category) => (
                      <option key={category.name} value={category.name}>
                        {category.name}
                      </option>
                    ))}
                  </select>
                </label>
                {canModerate && (
                  <label>
                    <span className="field-label">Status</span>
                    <select
                      value={form.status}
                      onChange={(event) => update("status", event.target.value)}
                      className="field-input capitalize"
                    >
                      {STATUSES.map((status) => (
                        <option key={status} value={status} className="capitalize">
                          {status}
                        </option>
                      ))}
                    </select>
                  </label>
                )}
                <label>
                  <span className="field-label">Brand</span>
                  <input
                    value={form.brand}
                    onChange={(event) => update("brand", event.target.value)}
                    className="field-input"
                  />
                </label>
                <label>
                  <span className="field-label">Model</span>
                  <input
                    value={form.model}
                    onChange={(event) => update("model", event.target.value)}
                    className="field-input"
                  />
                </label>
              </div>

              <label className="block">
                <span className="field-label">Image URL</span>
                <input
                  value={form.image}
                  onChange={(event) => update("image", event.target.value)}
                  placeholder="https://…"
                  className="field-input"
                />
              </label>

              <label className="block">
                <span className="field-label">Location</span>
                <input
                  required
                  value={form.location}
                  onChange={(event) => update("location", event.target.value)}
                  className="field-input"
                />
              </label>

              <label className="block">
                <span className="field-label">Description</span>
                <textarea
                  required
                  rows={3}
                  value={form.description}
                  onChange={(event) => update("description", event.target.value)}
                  className="field-input h-auto py-2.5"
                />
              </label>

              <label className="block">
                <span className="field-label">Rental terms</span>
                <textarea
                  required
                  rows={2}
                  value={form.terms}
                  onChange={(event) => update("terms", event.target.value)}
                  className="field-input h-auto py-2.5"
                />
              </label>

              <button
                type="submit"
                disabled={saving}
                className="inline-flex h-10 w-full items-center justify-center gap-2 rounded-lg bg-primary text-[12.5px] font-semibold text-primary-foreground transition hover:bg-primary/90 disabled:opacity-60"
              >
                {saving ? <Loader2 className="size-4 animate-spin" /> : <Save className="size-4" />}
                {saving ? "Saving…" : "Save changes"}
              </button>
            </form>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
