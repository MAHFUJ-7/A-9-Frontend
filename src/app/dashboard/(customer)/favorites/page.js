"use client";

import Link from "next/link";
import { useState } from "react";
import { toast } from "sonner";
import { ArrowUpRight, Heart, Loader2, XCircle } from "lucide-react";
import { useApi } from "@/hooks/use-api";
import { authFetch } from "@/lib/client-api";
import { categoryShortName } from "@/lib/categories";
import PageHeader from "@/components/dashboard/PageHeader";
import EmptyState, { EmptyStateLink } from "@/components/ui-bits/EmptyState";
import EquipmentCard, { EquipmentCardSkeleton } from "@/components/equipment/EquipmentCard";

export default function FavoritesPage() {
  const { data, loading, error, refetch } = useApi("/api/favorites");
  const [removing, setRemoving] = useState(null);
  const favorites = Array.isArray(data) ? data : [];

  const remove = async (entry) => {
    setRemoving(entry.equipmentId);
    try {
      await authFetch(`/api/favorites/${entry.equipmentId}`, { method: "DELETE" });
      toast.info("Removed from favorites.");
      refetch();
    } catch (err) {
      toast.error(err.message || "Could not remove this favorite.");
    } finally {
      setRemoving(null);
    }
  };

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Customer dashboard"
        title="Favorites"
        description="The equipment you saved for later. Favorites stay linked to your account."
        actions={
          <Link
            href="/all-equipment"
            className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-border bg-card px-4 text-[12px] font-semibold transition hover:border-primary/40 hover:text-primary"
          >
            Add more <ArrowUpRight className="size-3.5" />
          </Link>
        }
      />

      <div className="flex items-center gap-3 rounded-xl border border-border bg-card px-4 py-3">
        <span className="grid size-9 place-items-center rounded-lg bg-primary/12 text-primary">
          <Heart className="size-4" />
        </span>
        <div>
          <p className="font-heading text-lg font-semibold leading-none">{favorites.length}</p>
          <p className="mt-1 font-mono text-[8.5px] uppercase tracking-[0.14em] text-muted-foreground">
            saved listings
          </p>
        </div>
        <p className="ml-auto max-w-xs text-right text-[10.5px] leading-4 text-muted-foreground">
          Availability changes fast. Book early to lock in your dates.
        </p>
      </div>

      {loading ? (
        <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
          {Array.from({ length: 3 }).map((_, index) => (
            <EquipmentCardSkeleton key={index} />
          ))}
        </div>
      ) : error ? (
        <EmptyState
          icon={XCircle}
          title="Could not load favorites"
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
      ) : favorites.length === 0 ? (
        <EmptyState
          icon={Heart}
          title="Nothing saved yet"
          description="Tap the heart on any equipment detail page to keep it here for later."
          action={<EmptyStateLink href="/all-equipment">Explore equipment</EmptyStateLink>}
        />
      ) : (
        <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
          {favorites.map((entry) => (
            <EquipmentCard
              key={entry.id || entry.equipmentId}
              item={entry.equipment}
              footer={
                <div className="mt-3 flex items-center justify-between gap-2 border-t border-border/70 pt-2.5">
                  <span className="font-mono text-[8.5px] uppercase tracking-[0.12em] text-muted-foreground">
                    {categoryShortName(entry.equipment.category)}
                  </span>
                  <button
                    type="button"
                    disabled={removing === entry.equipmentId}
                    onClick={() => remove(entry)}
                    className="inline-flex items-center gap-1 text-[10.5px] font-medium text-destructive transition hover:underline disabled:opacity-50"
                  >
                    {removing === entry.equipmentId ? <Loader2 className="size-3 animate-spin" /> : <Heart className="size-3 fill-current" />}
                    Remove
                  </button>
                </div>
              }
            />
          ))}
        </div>
      )}
    </div>
  );
}
