"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import {
  AlertTriangle,
  ArrowLeft,
  BadgeCheck,
  CalendarDays,
  CheckCircle2,
  Clock,
  Heart,
  ImageOff,
  MapPin,
  Package,
  Ruler,
  ShieldCheck,
  Sparkles,
  Tag,
} from "lucide-react";
import AmbientBackdrop from "@/components/layout/AmbientBackdrop";
import { useSession } from "@/lib/auth-client";
import { authFetch } from "@/lib/client-api";
import { useApi } from "@/hooks/use-api";
import { categoryShortName } from "@/lib/categories";
import { formatCurrency, formatDate, rentalUnitLabel } from "@/lib/format";
import { sizedImage } from "@/lib/image";
import { normalizeRole } from "@/lib/roles";
import StatusBadge from "@/components/ui-bits/StatusBadge";
import BookingDialog from "@/components/equipment/BookingDialog";
import EquipmentReviews from "@/components/equipment/EquipmentReviews";

function Spec({ label, value, icon: Icon }) {
  return (
    <div className="flex items-start gap-2.5 border-b border-border/70 py-3 last:border-0">
      <Icon className="mt-0.5 size-3.5 shrink-0 text-primary" />
      <div className="min-w-0">
        <p className="font-mono text-[8.5px] uppercase tracking-[0.14em] text-muted-foreground">{label}</p>
        <p className="mt-0.5 truncate text-[12.5px] font-medium">{value || "—"}</p>
      </div>
    </div>
  );
}

export default function EquipmentDetails({ id, paymentCancelled = false }) {
  const router = useRouter();
  const { data: session } = useSession();
  const role = normalizeRole(session?.user?.role);
  const { data: item, loading, error, refetch } = useApi(`/api/equipment/${id}`);
  const [favorites, setFavorites] = useState(null);
  const [bookingOpen, setBookingOpen] = useState(false);
  const [paymentNoticeShown, setPaymentNoticeShown] = useState(false);

  useEffect(() => {
    if (!paymentCancelled || paymentNoticeShown) return;
    toast.warn("Checkout cancelled — your booking was not paid.");
    setPaymentNoticeShown(true);
    router.replace(`/equipment/${id}`);
  }, [paymentCancelled, paymentNoticeShown, router, id]);

  useEffect(() => {
    if (!session?.user || role !== "customer") return;
    let active = true;
    authFetch("/api/favorites")
      .then((list) => {
        if (active) setFavorites(list.map((entry) => String(entry.equipmentId)));
      })
      .catch(() => {
        if (active) setFavorites([]);
      });
    return () => {
      active = false;
    };
  }, [session?.user, role]);

  const inFavorites = favorites?.includes(String(id)) ?? false;

  const toggleFavorite = async () => {
    if (!item || favorites === null) return;
    const next = inFavorites
      ? (favorites || []).filter((value) => value !== String(id))
      : [...(favorites || []), String(id)];
    setFavorites(next);
    try {
      if (inFavorites) {
        await authFetch(`/api/favorites/${id}`, { method: "DELETE" });
        toast.info("Removed from favorites.");
      } else {
        await authFetch("/api/favorites", {
          method: "POST",
          body: JSON.stringify({ equipmentId: id }),
        });
        toast.success("Saved to favorites.");
      }
    } catch (err) {
      setFavorites(favorites);
      toast.error(err.message || "Could not update favorites.");
    }
  };

  if (loading) {
    return (
      <div className="container-x py-10">
        <div className="h-4 w-40 animate-pulse rounded bg-secondary" />
        <div className="mt-6 grid gap-8 lg:grid-cols-[1.5fr_1fr]">
          <div>
            <div className="aspect-[4/3] animate-pulse rounded-2xl border border-border bg-card" />
            <div className="mt-6 h-40 animate-pulse rounded-xl border border-border bg-card" />
          </div>
          <div className="h-72 animate-pulse rounded-xl border border-border bg-card" />
        </div>
      </div>
    );
  }

  if (error || !item) {
    return (
      <div className="container-x py-20">
        <div className="mx-auto max-w-lg rounded-xl border border-dashed border-border bg-card px-6 py-14 text-center">
          <span className="mx-auto grid size-12 place-items-center rounded-xl border border-border bg-secondary text-primary">
            <AlertTriangle className="size-5" />
          </span>
          <h1 className="mt-4 font-heading text-xl font-semibold">
            {error?.status === 404 ? "Listing unavailable" : "Could not load this listing"}
          </h1>
          <p className="mt-2 text-[13px] leading-5 text-muted-foreground">
            {error?.message ||
              "The equipment may have been removed or is awaiting approval. Try the catalogue for something similar."}
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-2">
            <button
              type="button"
              onClick={() => refetch()}
              className="inline-flex h-9 items-center rounded-lg border border-border px-4 text-[12.5px] font-semibold transition hover:border-primary/40 hover:text-primary"
            >
              Try again
            </button>
            <Link
              href="/all-equipment"
              className="inline-flex h-9 items-center rounded-lg bg-primary px-4 text-[12.5px] font-semibold text-primary-foreground"
            >
              Browse equipment
            </Link>
          </div>
        </div>
      </div>
    );
  }

  const available = Number(item.quantity) > 0;
  const canBook = role === "customer" && available;
  const specs = [
    { label: "Brand", value: item.brand, icon: Tag },
    { label: "Model", value: item.model, icon: Ruler },
    { label: "Condition", value: item.condition, icon: Sparkles },
    { label: "Quantity available", value: `${item.quantity} unit(s)`, icon: Package },
    { label: "Rental type", value: `${item.rentalType} rate`, icon: CalendarDays },
    { label: "Location", value: item.location, icon: MapPin },
  ];

  return (
    <div className="relative pb-24 lg:pb-0">
      <AmbientBackdrop />
      <div className="container-x py-7 lg:py-10">
        <nav className="flex flex-wrap items-center gap-1.5 font-mono text-[9.5px] uppercase tracking-[0.16em] text-muted-foreground">
          <Link href="/" className="transition hover:text-primary">
            Home
          </Link>
          <span className="text-border">/</span>
          <Link href="/all-equipment" className="transition hover:text-primary">
            Equipment
          </Link>
          <span className="text-border">/</span>
          <span className="max-w-52 truncate text-foreground">{item.name}</span>
        </nav>

        {item.status !== "approved" && (
          <div className="mt-5 flex items-start gap-3 rounded-lg border border-amber-500/30 bg-amber-500/10 px-4 py-3">
            <AlertTriangle className="mt-0.5 size-4 shrink-0 text-amber-600" />
            <div>
              <p className="text-[12px] font-semibold text-amber-700 dark:text-amber-400">
                This listing is {item.status}
              </p>
              <p className="mt-0.5 text-[11px] leading-4 text-amber-700/70 dark:text-amber-400/70">
                Only you and platform admins can see it until an admin approves it.
              </p>
            </div>
          </div>
        )}

        <div className="mt-6 grid gap-8 lg:grid-cols-[1.5fr_1fr] lg:items-start">
          <div className="min-w-0">
            <div className="relative overflow-hidden rounded-2xl border border-border bg-secondary">
              {item.image ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={sizedImage(item.image, 960)}
                  alt={item.name}
                  fetchPriority="high"
                  decoding="async"
                  className="aspect-[4/3] w-full object-cover"
                />
              ) : (
                <div className="grid aspect-[4/3] place-items-center text-muted-foreground">
                  <ImageOff className="size-10" />
                </div>
              )}
              <div className="absolute inset-x-4 top-4 flex items-start justify-between gap-2">
                <span className="rounded-md bg-brand px-2.5 py-1 font-mono text-[9px] font-bold uppercase tracking-[0.16em] text-brand-foreground">
                  {categoryShortName(item.category)}
                </span>
                <StatusBadge status={available ? "available" : "unavailable"} label={available ? "Available" : "Booked out"} />
              </div>
            </div>

            <div className="mt-6">
              <div className="flex flex-wrap items-center gap-2">
                <span className="font-mono text-[9px] uppercase tracking-[0.18em] text-primary">
                  {categoryShortName(item.category)}
                </span>
                <span className="size-1 rounded-full bg-border" />
                <span className="flex items-center gap-1 text-[10.5px] text-muted-foreground">
                  <MapPin className="size-3" /> {item.location}
                </span>
                <span className="size-1 rounded-full bg-border" />
                <span className="text-[10.5px] text-muted-foreground">Listed {formatDate(item.createdAt)}</span>
              </div>
              <h1 className="display mt-3 text-3xl leading-[1.05] sm:text-4xl">{item.name}</h1>
              <p className="mt-4 whitespace-pre-line text-[13.5px] leading-7 text-foreground/80">
                {item.description}
              </p>
            </div>

            <section className="mt-8">
              <h2 className="flex items-center gap-2 font-heading text-[16px] font-semibold">
                <span className="font-mono text-[9px] text-muted-foreground/50">01</span>
                Specifications
              </h2>
              <div className="mt-3 grid gap-x-8 rounded-xl border border-border bg-card px-5 py-1 sm:grid-cols-2">
                {specs.map((spec) => (
                  <Spec key={spec.label} {...spec} />
                ))}
              </div>
            </section>

            <section className="mt-8">
              <h2 className="flex items-center gap-2 font-heading text-[16px] font-semibold">
                <span className="font-mono text-[9px] text-muted-foreground/50">02</span>
                Rental terms & handover
              </h2>
              <div className="mt-3 rounded-xl border border-border bg-card p-5">
                <p className="whitespace-pre-line text-[12.5px] leading-6 text-foreground/75">{item.terms}</p>
                <div className="mt-4 grid gap-3 border-t border-border pt-4 sm:grid-cols-2">
                  <div className="flex items-start gap-2.5">
                    <ShieldCheck className="mt-0.5 size-4 shrink-0 text-primary" />
                    <div>
                      <p className="text-[11.5px] font-medium">Protected handover</p>
                      <p className="mt-0.5 text-[10.5px] leading-4 text-muted-foreground">
                        Contact and delivery details are shared with the owner once your booking is confirmed.
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start gap-2.5">
                    <Clock className="mt-0.5 size-4 shrink-0 text-primary" />
                    <div>
                      <p className="text-[11.5px] font-medium">Free cancellation while pending</p>
                      <p className="mt-0.5 text-[10.5px] leading-4 text-muted-foreground">
                        You can cancel from My Rentals before the owner confirms the request.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </section>

            <section className="mt-8 rounded-xl border border-border bg-card p-5">
              <h2 className="font-mono text-[9px] uppercase tracking-[0.18em] text-muted-foreground">
                Listed by
              </h2>
              <div className="mt-3 flex items-center justify-between gap-4">
                <div className="flex min-w-0 items-center gap-3">
                  <span className="grid size-10 shrink-0 place-items-center overflow-hidden rounded-lg bg-primary/12 font-heading text-sm font-bold text-primary">
                    {item.ownerImage ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img
                        src={sizedImage(item.ownerImage, 96)}
                        alt=""
                        loading="lazy"
                        decoding="async"
                        className="size-full object-cover"
                      />
                    ) : (
                      (item.ownerName || "O").charAt(0).toUpperCase()
                    )}
                  </span>
                  <div className="min-w-0">
                    <p className="truncate text-[13px] font-semibold">{item.ownerName || "Verified owner"}</p>
                    <p className="mt-0.5 flex items-center gap-1 text-[10.5px] text-emerald-600">
                      <BadgeCheck className="size-3" /> Identity verified
                    </p>
                  </div>
                </div>
                <span className="rounded-full border border-border px-2.5 py-1 font-mono text-[8.5px] uppercase tracking-[0.12em] text-muted-foreground">
                  Verified owner
                </span>
              </div>
            </section>

            <EquipmentReviews equipmentId={id} canWrite={role === "customer"} />
          </div>

          <aside className="lg:sticky lg:top-24">
            <div className="overflow-hidden rounded-xl border border-border bg-card">
              <div className="border-b border-border p-5">
                <p className="font-mono text-[9px] uppercase tracking-[0.18em] text-muted-foreground">Rental rate</p>
                <div className="mt-2 flex items-baseline gap-1.5">
                  <span className="font-heading text-3xl font-semibold tracking-tight">
                    {formatCurrency(item.price)}
                  </span>
                  <span className="text-[12px] text-muted-foreground">/ {rentalUnitLabel(item.rentalType)}</span>
                </div>
                <div className="mt-3 flex items-center justify-between gap-2">
                  <StatusBadge status={available ? "available" : "unavailable"} label={available ? `${item.quantity} available` : "Unavailable"} />
                  <span className="font-mono text-[9px] uppercase tracking-[0.12em] text-muted-foreground">
                    + no hidden fees
                  </span>
                </div>
              </div>

              <div className="space-y-2.5 p-5">
                {canBook ? (
                  <>
                    <button
                      type="button"
                      onClick={() => setBookingOpen(true)}
                      className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-lg bg-primary text-[13px] font-semibold text-primary-foreground transition hover:bg-primary/90"
                    >
                      Book now <CalendarDays className="size-4" />
                    </button>
                    <button
                      type="button"
                      onClick={toggleFavorite}
                      className={`inline-flex h-10 w-full items-center justify-center gap-2 rounded-lg border text-[12.5px] font-medium transition ${
                        inFavorites
                          ? "border-primary/40 bg-primary/10 text-primary"
                          : "border-border text-foreground hover:border-primary/40 hover:text-primary"
                      }`}
                    >
                      <Heart className={`size-3.5 ${inFavorites ? "fill-primary" : ""}`} />
                      {inFavorites ? "Saved to favorites" : "Add to favorites"}
                    </button>
                  </>
                ) : (
                  <div className="rounded-lg border border-dashed border-border p-3 text-center">
                    <p className="text-[11.5px] font-medium">
                      {role !== "customer"
                        ? "Only customer accounts can book equipment."
                        : "This equipment is currently booked out."}
                    </p>
                    <p className="mt-0.5 text-[10.5px] text-muted-foreground">
                      Browse similar gear or check back soon.
                    </p>
                  </div>
                )}

                <div className="mt-1 space-y-2 rounded-lg bg-secondary/50 p-3">
                  {[
                    "Secure Stripe checkout",
                    "Cancel free while pending",
                    "Owner contact shared after confirmation",
                  ].map((line) => (
                    <p key={line} className="flex items-center gap-2 text-[10.5px] text-muted-foreground">
                      <CheckCircle2 className="size-3 text-primary" /> {line}
                    </p>
                  ))}
                </div>
              </div>

              <div className="border-t border-border px-5 py-3">
                <Link
                  href="/all-equipment"
                  className="inline-flex items-center gap-1.5 text-[11.5px] font-medium text-muted-foreground transition hover:text-primary"
                >
                  <ArrowLeft className="size-3.5" /> Back to catalogue
                </Link>
              </div>
            </div>

            <div className="mt-4 rounded-lg border border-dashed border-border p-4">
              <p className="flex items-center gap-1.5 font-mono text-[8.5px] uppercase tracking-[0.14em] text-muted-foreground">
                <ShieldCheck className="size-3 text-primary" /> RentForge protection
              </p>
              <p className="mt-1.5 text-[11px] leading-5 text-muted-foreground">
                Payments are held by Stripe until checkout completes. Report a
                mismatch within 2 hours of handover and we&apos;ll step in.
              </p>
            </div>
          </aside>
        </div>
      </div>

      {canBook && (
        <div className="fixed inset-x-0 bottom-0 z-40 border-t border-border bg-card/95 px-4 py-3 backdrop-blur lg:hidden">
          <div className="mx-auto flex max-w-lg items-center gap-3">
            <div className="min-w-0 flex-1">
              <p className="font-heading text-lg font-semibold leading-none">{formatCurrency(item.price)}</p>
              <p className="mt-1 text-[10px] text-muted-foreground">per {rentalUnitLabel(item.rentalType)}</p>
            </div>
            <button
              type="button"
              onClick={() => setBookingOpen(true)}
              className="inline-flex h-10 flex-1 items-center justify-center gap-1.5 rounded-lg bg-primary text-[12.5px] font-semibold text-primary-foreground"
            >
              Book this equipment
            </button>
          </div>
        </div>
      )}

      {canBook && <BookingDialog open={bookingOpen} onClose={() => setBookingOpen(false)} item={item} />}
    </div>
  );
}
