"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Loader2, PackagePlus, ShieldCheck } from "lucide-react";
import { toast } from "sonner";
import { CATEGORIES, CONDITIONS, RENTAL_TYPES } from "@/lib/categories";
import { authFetch } from "@/lib/client-api";
import PageHeader from "@/components/dashboard/PageHeader";
import ImageUploader from "@/components/equipment/ImageUploader";
import { BRAND_MUTED as COLOR_MUTED, BRAND_ORANGE as COLOR_BRAND } from "@/lib/colors";

const initial = {
  name: "",
  description: "",
  category: CATEGORIES[0].name,
  location: "",
  price: "",
  rentalType: "daily",
  quantity: "1",
  condition: "Excellent",
  brand: "",
  model: "",
  image: "",
  terms: "Equipment must be returned in the same condition. Fuel/consumables are the renter's responsibility unless agreed otherwise.",
};

export default function AddEquipmentPage() {
  const router = useRouter();
  const [form, setForm] = useState(initial);
  const [saving, setSaving] = useState(false);

  const update = (key, value) => setForm((current) => ({ ...current, [key]: value }));

  const submit = async (event) => {
    event.preventDefault();
    if (!form.image) {
      toast.error("Add at least one equipment photo.");
      return;
    }
    if (Number(form.price) <= 0) {
      toast.error("Daily/weekly/monthly rate must be greater than zero.");
      return;
    }
    if (Number(form.quantity) < 1) {
      toast.error("Quantity must be at least 1.");
      return;
    }

    setSaving(true);
    try {
      await authFetch("/api/equipment", {
        method: "POST",
        body: JSON.stringify({
          ...form,
          price: Number(form.price),
          quantity: Number(form.quantity),
        }),
      });

      const { default: Swal } = await import("sweetalert2");
      await Swal.fire({
        title: "Listing submitted",
        text: "An admin will review your equipment. Once approved, it appears in the public catalogue.",
        icon: "success",
        confirmButtonText: "Go to my equipment",
        confirmButtonColor: COLOR_BRAND,
        background: "var(--card)",
        color: "var(--foreground)",
      });
      toast.success("Equipment submitted for approval.");
      router.push("/dashboard/my-equipment");
      router.refresh();
    } catch (err) {
      toast.error(err.message || "Could not submit the listing.");
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Owner dashboard"
        title="Add equipment"
        description="List a new item for rent. Every submission is reviewed by an admin before going live."
      />

      <form onSubmit={submit} className="grid gap-5 lg:grid-cols-[1.4fr_0.6fr] lg:items-start">
        <div className="space-y-5">
          <section className="rounded-xl border border-border bg-card p-5">
            <div className="flex items-center gap-2 border-b border-border pb-4">
              <span className="grid size-7 place-items-center rounded-md bg-primary/12 font-mono text-[9px] font-semibold text-primary">
                01
              </span>
              <h2 className="font-heading text-[15px] font-semibold">The basics</h2>
            </div>
            <div className="mt-4 space-y-3">
              <label className="block">
                <span className="field-label">Equipment name</span>
                <input
                  required
                  value={form.name}
                  onChange={(event) => update("name", event.target.value)}
                  placeholder="e.g. CAT 320 Hydraulic Excavator"
                  className="field-input"
                />
              </label>
              <label className="block">
                <span className="field-label">Description</span>
                <textarea
                  required
                  rows={4}
                  value={form.description}
                  onChange={(event) => update("description", event.target.value)}
                  placeholder="What it is, what it includes, and what the renter should know…"
                  className="field-input h-auto py-2.5"
                />
              </label>
              <div className="grid gap-3 sm:grid-cols-2">
                <label>
                  <span className="field-label">Category</span>
                  <select
                    value={form.category}
                    onChange={(event) => update("category", event.target.value)}
                    className="field-input"
                  >
                    {CATEGORIES.map((category) => (
                      <option key={category.name} value={category.name}>
                        {category.name}
                      </option>
                    ))}
                  </select>
                </label>
                <label>
                  <span className="field-label">Location</span>
                  <input
                    required
                    value={form.location}
                    onChange={(event) => update("location", event.target.value)}
                    placeholder="Area, city"
                    className="field-input"
                  />
                </label>
              </div>
            </div>
          </section>

          <section className="rounded-xl border border-border bg-card p-5">
            <div className="flex items-center gap-2 border-b border-border pb-4">
              <span className="grid size-7 place-items-center rounded-md bg-primary/12 font-mono text-[9px] font-semibold text-primary">
                02
              </span>
              <h2 className="font-heading text-[15px] font-semibold">Specs & pricing</h2>
            </div>
            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              <label>
                <span className="field-label">Brand</span>
                <input
                  required
                  value={form.brand}
                  onChange={(event) => update("brand", event.target.value)}
                  placeholder="Caterpillar"
                  className="field-input"
                />
              </label>
              <label>
                <span className="field-label">Model</span>
                <input
                  required
                  value={form.model}
                  onChange={(event) => update("model", event.target.value)}
                  placeholder="320 GC"
                  className="field-input"
                />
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
                <span className="field-label">Quantity available</span>
                <input
                  type="number"
                  min="1"
                  step="1"
                  required
                  value={form.quantity}
                  onChange={(event) => update("quantity", event.target.value)}
                  className="field-input"
                />
              </label>
              <label>
                <span className="field-label">Rental rate (USD)</span>
                <input
                  type="number"
                  min="0.01"
                  step="0.01"
                  required
                  value={form.price}
                  onChange={(event) => update("price", event.target.value)}
                  placeholder="180.00"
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
                      Per {type.value === "daily" ? "day" : type.value === "weekly" ? "week" : "month"}
                    </option>
                  ))}
                </select>
              </label>
            </div>
            <label className="mt-3 block">
              <span className="field-label">Rental terms</span>
              <textarea
                required
                rows={3}
                value={form.terms}
                onChange={(event) => update("terms", event.target.value)}
                className="field-input h-auto py-2.5"
              />
            </label>
          </section>

          <section className="rounded-xl border border-border bg-card p-5">
            <div className="flex items-center gap-2 border-b border-border pb-4">
              <span className="grid size-7 place-items-center rounded-md bg-primary/12 font-mono text-[9px] font-semibold text-primary">
                03
              </span>
              <h2 className="font-heading text-[15px] font-semibold">Photo</h2>
            </div>
            <div className="mt-4">
              <ImageUploader
                value={form.image}
                onChange={(value) => update("image", value)}
                label="Equipment photo"
              />
            </div>
          </section>
        </div>

        <aside className="space-y-4 lg:sticky lg:top-24">
          <div className="rounded-xl border border-border bg-card p-5">
            <p className="font-mono text-[9px] uppercase tracking-[0.18em] text-primary">Before you publish</p>
            <ul className="mt-3 space-y-2.5">
              {[
                "Use a clear, real photo of the exact equipment.",
                "Describe included accessories and fuel policy.",
                "Set a rate you're happy with for the full rental period.",
                "Admins review every listing within one business day.",
              ].map((line) => (
                <li key={line} className="flex gap-2 text-[11.5px] leading-5 text-muted-foreground">
                  <ShieldCheck className="mt-0.5 size-3.5 shrink-0 text-primary" /> {line}
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-xl border border-border bg-ink p-5 text-white blueprint-inverse">
            <p className="font-mono text-[9px] uppercase tracking-[0.18em] text-white/50">Owner earnings</p>
            <p className="mt-2 text-[12px] leading-5 text-white/60">
              You keep 100% of the rental rate in this demo. Payouts are recorded
              after Stripe confirms payment.
            </p>
          </div>

          <button
            type="submit"
            disabled={saving}
            className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-lg bg-primary text-[13px] font-semibold text-primary-foreground transition hover:bg-primary/90 disabled:opacity-60"
          >
            {saving ? <Loader2 className="size-4 animate-spin" /> : <PackagePlus className="size-4" />}
            {saving ? "Submitting listing…" : "Submit for approval"}
          </button>
        </aside>
      </form>
    </div>
  );
}
