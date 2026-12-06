"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { toast } from "sonner";
import {
  Check,
  ImageOff,
  Loader2,
  Package,
  Pencil,
  Search,
  ShieldCheck,
  Trash2,
  X,
  XCircle,
} from "lucide-react";
import { useApi } from "@/hooks/use-api";
import { authFetch } from "@/lib/client-api";
import { categoryShortName } from "@/lib/categories";
import { sizedImage } from "@/lib/image";
import { formatCurrency, rentalUnitLabel } from "@/lib/format";
import PageHeader from "@/components/dashboard/PageHeader";
import StatCard from "@/components/ui-bits/StatCard";
import StatusBadge from "@/components/ui-bits/StatusBadge";
import EmptyState from "@/components/ui-bits/EmptyState";
import EditEquipmentDialog from "@/components/dashboard/EditEquipmentDialog";
import { BRAND_MUTED as COLOR_MUTED, BRAND_ORANGE as COLOR_BRAND } from "@/lib/colors";

const TABS = ["all", "pending", "approved", "rejected"];

export default function AllEquipmentPage() {
  const { data, loading, error, refetch } = useApi("/api/equipment/admin/all");
  const [tab, setTab] = useState("all");
  const [search, setSearch] = useState("");
  const [busy, setBusy] = useState(null);
  const [editing, setEditing] = useState(null);
  const items = useMemo(() => (Array.isArray(data) ? data : []), [data]);

  const counts = {
    pending: items.filter((item) => item.status === "pending").length,
    approved: items.filter((item) => item.status === "approved").length,
    rejected: items.filter((item) => item.status === "rejected").length,
  };

  const visible = useMemo(() => {
    const term = search.trim().toLowerCase();
    return items.filter((item) => {
      const matchesTab = tab === "all" || item.status === tab;
      const matchesSearch =
        !term ||
        item.name?.toLowerCase().includes(term) ||
        item.ownerEmail?.toLowerCase().includes(term) ||
        item.category?.toLowerCase().includes(term);
      return matchesTab && matchesSearch;
    });
  }, [items, tab, search]);

  const setStatus = async (item, status) => {
    if (status === "rejected") {
      const { default: Swal } = await import("sweetalert2");
      const confirmation = await Swal.fire({
        title: "Reject this listing?",
        text: `${item.name} will be hidden from the catalogue. The owner can edit and resubmit it.`,
        icon: "warning",
        showCancelButton: true,
        confirmButtonText: "Reject listing",
        cancelButtonText: "Keep it",
        confirmButtonColor: COLOR_BRAND,
        cancelButtonColor: COLOR_MUTED,
        background: "var(--card)",
        color: "var(--foreground)",
      });
      if (!confirmation.isConfirmed) return;
    }

    setBusy(`${item.id}:${status}`);
    try {
      await authFetch(`/api/equipment/${item.id}/status`, {
        method: "PATCH",
        body: JSON.stringify({ status }),
      });
      toast.success(status === "approved" ? "Listing approved." : "Listing rejected.");
      refetch();
    } catch (err) {
      toast.error(err.message || "Could not update the listing.");
    } finally {
      setBusy(null);
    }
  };

  const remove = async (item) => {
    const { default: Swal } = await import("sweetalert2");
    const confirmation = await Swal.fire({
      title: "Delete this listing?",
      text: `${item.name} will be permanently removed from the platform.`,
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: "Delete listing",
      cancelButtonText: "Keep it",
      confirmButtonColor: COLOR_BRAND,
      cancelButtonColor: COLOR_MUTED,
      background: "var(--card)",
      color: "var(--foreground)",
    });
    if (!confirmation.isConfirmed) return;

    setBusy(`${item.id}:delete`);
    try {
      await authFetch(`/api/equipment/${item.id}`, { method: "DELETE" });
      toast.success("Listing deleted.");
      refetch();
    } catch (err) {
      toast.error(err.message || "Could not delete the listing.");
    } finally {
      setBusy(null);
    }
  };

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Admin dashboard"
        title="All equipment"
        description="Approve new listings and moderate everything in the catalogue."
      />

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard label="Total listings" value={items.length} hint="All equipment" icon={Package} />
        <StatCard label="Approved" value={counts.approved} hint="Live in the catalogue" icon={ShieldCheck} />
        <StatCard label="Pending review" value={counts.pending} hint="Hidden from the public" icon={Package} />
        <StatCard label="Rejected" value={counts.rejected} hint="Owner can resubmit" icon={XCircle} />
      </div>

      <div className="rounded-xl border border-border bg-card">
        <div className="flex flex-col gap-3 border-b border-border p-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-1 overflow-x-auto">
            {TABS.map((option) => {
              const count = option === "all" ? items.length : counts[option] || 0;
              return (
                <button
                  key={option}
                  type="button"
                  onClick={() => setTab(option)}
                  className={`flex shrink-0 items-center gap-1.5 rounded-md px-2.5 py-1.5 text-[11.5px] font-medium capitalize transition ${
                    tab === option ? "bg-primary/12 text-primary" : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  {option}
                  <span className="font-mono text-[8.5px] opacity-60">{count}</span>
                </button>
              );
            })}
          </div>
          <label className="flex items-center gap-2 rounded-md border border-input bg-background px-2.5">
            <Search className="size-3.5 text-muted-foreground" />
            <input
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search listing or owner…"
              className="h-8 w-full bg-transparent text-[11.5px] outline-none sm:w-56"
            />
          </label>
        </div>

        {loading ? (
          <div className="space-y-2 p-4">
            {Array.from({ length: 5 }).map((_, index) => (
              <div key={index} className="h-20 animate-pulse rounded-lg bg-secondary" />
            ))}
          </div>
        ) : error ? (
          <div className="p-6">
            <EmptyState
              icon={XCircle}
              compact
              title="Could not load equipment"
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
          </div>
        ) : visible.length === 0 ? (
          <div className="p-6">
            <EmptyState icon={Package} compact title="No listings in this view" description="Try another status tab or clear the search." />
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[880px] text-left text-[12px]">
              <thead>
                <tr className="border-b border-border bg-secondary/40 font-mono text-[8.5px] uppercase tracking-[0.14em] text-muted-foreground">
                  <th className="px-4 py-2.5 font-medium">Equipment</th>
                  <th className="px-4 py-2.5 font-medium">Category</th>
                  <th className="px-4 py-2.5 font-medium">Owner</th>
                  <th className="px-4 py-2.5 font-medium">Price</th>
                  <th className="px-4 py-2.5 font-medium">Qty</th>
                  <th className="px-4 py-2.5 font-medium">Status</th>
                  <th className="px-4 py-2.5 text-right font-medium">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {visible.map((item) => (
                  <tr key={item.id} className="align-middle transition hover:bg-secondary/25">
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
                          <Link
                            href={`/equipment/${item.id}`}
                            className="block max-w-52 truncate font-medium transition hover:text-primary"
                          >
                            {item.name}
                          </Link>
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
                      <p className="max-w-40 truncate text-[11px]">{item.ownerName || "Owner"}</p>
                      <p className="max-w-40 truncate text-[10px] text-muted-foreground">{item.ownerEmail}</p>
                    </td>
                    <td className="px-4 py-3">
                      <p className="font-heading text-[13px] font-semibold">{formatCurrency(item.price)}</p>
                      <p className="mt-0.5 font-mono text-[8.5px] uppercase tracking-[0.1em] text-muted-foreground">
                        per {rentalUnitLabel(item.rentalType)}
                      </p>
                    </td>
                    <td className="px-4 py-3 text-[11px] text-muted-foreground">{item.quantity}</td>
                    <td className="px-4 py-3">
                      <StatusBadge status={item.status} />
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex flex-wrap items-center justify-end gap-1.5">
                        {item.status !== "approved" && (
                          <button
                            type="button"
                            disabled={Boolean(busy)}
                            onClick={() => setStatus(item, "approved")}
                            className="inline-flex h-7 items-center gap-1 rounded-md bg-emerald-600 px-2 text-[10px] font-semibold text-white transition hover:bg-emerald-700 disabled:opacity-50"
                          >
                            {busy === `${item.id}:approved` ? <Loader2 className="size-3 animate-spin" /> : <Check className="size-3" />}
                            Approve
                          </button>
                        )}
                        {item.status !== "rejected" && (
                          <button
                            type="button"
                            disabled={Boolean(busy)}
                            onClick={() => setStatus(item, "rejected")}
                            className="inline-flex h-7 items-center gap-1 rounded-md border border-amber-500/30 px-2 text-[10px] font-semibold text-amber-700 transition hover:bg-amber-500/10 disabled:opacity-50 dark:text-amber-400"
                          >
                            {busy === `${item.id}:rejected` ? <Loader2 className="size-3 animate-spin" /> : <X className="size-3" />}
                            Reject
                          </button>
                        )}
                        <button
                          type="button"
                          disabled={Boolean(busy)}
                          onClick={() => setEditing(item)}
                          className="inline-flex h-7 items-center gap-1 rounded-md border border-border px-2 text-[10px] font-semibold text-muted-foreground transition hover:border-primary/40 hover:text-primary disabled:opacity-50"
                        >
                          <Pencil className="size-3" />
                          Update
                        </button>
                        <button
                          type="button"
                          disabled={Boolean(busy)}
                          onClick={() => remove(item)}
                          className="inline-grid size-7 place-items-center rounded-md border border-destructive/20 text-destructive transition hover:bg-destructive/10 disabled:opacity-50"
                          aria-label="Delete listing"
                        >
                          {busy === `${item.id}:delete` ? <Loader2 className="size-3 animate-spin" /> : <Trash2 className="size-3" />}
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      <EditEquipmentDialog
        open={Boolean(editing)}
        item={editing}
        canModerate
        onClose={() => setEditing(null)}
        onSaved={refetch}
      />
    </div>
  );
}
