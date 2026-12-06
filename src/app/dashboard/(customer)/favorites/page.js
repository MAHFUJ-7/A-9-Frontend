"use client";

import Link from "next/link";
import { useState } from "react";
import { toast } from "sonner";
import { ArrowUpRight, Heart, ImageOff, Loader2, XCircle } from "lucide-react";
import { useApi } from "@/hooks/use-api";
import { authFetch } from "@/lib/client-api";
import { categoryShortName } from "@/lib/categories";
import { formatCurrency, rentalUnitLabel } from "@/lib/format";
import PageHeader from "@/components/dashboard/PageHeader";
import StatusBadge from "@/components/ui-bits/StatusBadge";
import EmptyState, { EmptyStateLink } from "@/components/ui-bits/EmptyState";
import { sizedImage } from "@/lib/image";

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
        <div className="space-y-2 rounded-xl border border-border bg-card p-4">
          {Array.from({ length: 4 }).map((_, index) => (
            <div key={index} className="h-14 animate-pulse rounded-lg bg-secondary" />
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
        <div className="overflow-hidden rounded-xl border border-border bg-card">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[760px] text-left text-[12px]">
              <thead>
                <tr className="border-b border-border bg-secondary/40 font-mono text-[8.5px] uppercase tracking-[0.14em] text-muted-foreground">
                  <th className="px-4 py-2.5 font-medium">Equipment</th>
                  <th className="px-4 py-2.5 font-medium">Category</th>
                  <th className="px-4 py-2.5 font-medium">Price</th>
                  <th className="px-4 py-2.5 font-medium">Availability</th>
                  <th className="px-4 py-2.5 text-right font-medium">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {favorites.map((entry) => {
                  const item = entry.equipment;
                  const available = Number(item.quantity) > 0;
                  return (
                    <tr key={entry.id || entry.equipmentId} className="align-middle transition hover:bg-secondary/25">
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-2.5">
                          <span className="grid size-10 shrink-0 place-items-center overflow-hidden rounded-lg bg-secondary">
                            {item.image ? (
                              // eslint-disable-next-line @next/next/no-img-element
                              <img src={sizedImage(item.image, 160)} alt="" loading="lazy" decoding="async" className="size-full object-cover" />
                            ) : (
                              <ImageOff className="size-4 text-muted-foreground" />
                            )}
                          </span>
                          <div className="min-w-0">
                            <p className="max-w-56 truncate font-medium">{item.name}</p>
                            <p className="mt-0.5 truncate text-[10px] text-muted-foreground">
                              {item.location || "Location not set"}
                            </p>
                          </div>
                        </div>
                      </td>
                      <td className="px-4 py-3 text-[11px] text-muted-foreground">
                        {categoryShortName(item.category)}
                      </td>
                      <td className="px-4 py-3">
                        <p className="font-heading text-[13px] font-semibold">{formatCurrency(item.price)}</p>
                        <p className="mt-0.5 font-mono text-[8.5px] uppercase tracking-[0.1em] text-muted-foreground">
                          per {rentalUnitLabel(item.rentalType)}
                        </p>
                      </td>
                      <td className="px-4 py-3">
                        <StatusBadge status={available ? "available" : "unavailable"} />
                      </td>
                      <td className="px-4 py-3">
                        <div className="flex items-center justify-end gap-1.5">
                          <Link
                            href={`/equipment/${item.id}`}
                            className="inline-flex h-7 items-center gap-1 rounded-md bg-primary px-2.5 text-[10px] font-semibold text-primary-foreground transition hover:bg-primary/90"
                          >
                            View details <ArrowUpRight className="size-3" />
                          </Link>
                          <button
                            type="button"
                            disabled={removing === entry.equipmentId}
                            onClick={() => remove(entry)}
                            className="inline-flex h-7 items-center gap-1 rounded-md border border-destructive/25 px-2 text-[10px] font-medium text-destructive transition hover:bg-destructive/10 disabled:opacity-50"
                          >
                            {removing === entry.equipmentId ? (
                              <Loader2 className="size-3 animate-spin" />
                            ) : (
                              <Heart className="size-3 fill-current" />
                            )}
                            Remove favorite
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
