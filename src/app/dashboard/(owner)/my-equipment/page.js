"use client";

import Link from "next/link";
import { useState } from "react";
import { toast } from "sonner";
import {
  ArrowUpRight,
  ImageOff,
  Package,
  Pencil,
  Plus,
  ShieldCheck,
  Trash2,
  XCircle,
} from "lucide-react";
import { useApi } from "@/hooks/use-api";
import { authFetch } from "@/lib/client-api";
import { categoryShortName } from "@/lib/categories";
import { formatCurrency, rentalUnitLabel } from "@/lib/format";
import PageHeader from "@/components/dashboard/PageHeader";
import { sizedImage } from "@/lib/image";
import StatCard from "@/components/ui-bits/StatCard";
import StatusBadge from "@/components/ui-bits/StatusBadge";
import EmptyState, { EmptyStateLink } from "@/components/ui-bits/EmptyState";
import EditEquipmentDialog from "@/components/dashboard/EditEquipmentDialog";
import { BRAND_MUTED as COLOR_MUTED, BRAND_ORANGE as COLOR_BRAND } from "@/lib/colors";

const TABS = [
  { value: "all", label: "All" },
  { value: "approved", label: "Approved" },
  { value: "pending", label: "Pending" },
  { value: "rejected", label: "Rejected" },
];

export default function MyEquipmentPage() {
  const { data, loading, error, refetch } = useApi("/api/equipment/mine");
  const [tab, setTab] = useState("all");
  const [editing, setEditing] = useState(null);
  const items = Array.isArray(data) ? data : [];

  const counts = {
    approved: items.filter((item) => item.status === "approved").length,
    pending: items.filter((item) => item.status === "pending").length,
    rejected: items.filter((item) => item.status === "rejected").length,
  };

  const visible = tab === "all" ? items : items.filter((item) => item.status === tab);

  const remove = async (item) => {
    const { default: Swal } = await import("sweetalert2");
    const confirmation = await Swal.fire({
      title: "Delete this listing?",
      text: `${item.name} will be removed from your catalogue permanently.`,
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

    try {
      await authFetch(`/api/equipment/${item.id}`, { method: "DELETE" });
      toast.success("Listing deleted.");
      refetch();
    } catch (err) {
      toast.error(err.message || "Could not delete the listing.");
    }
  };

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Owner dashboard"
        title="My equipment"
        description="Manage pricing, stock and approval status for every item you list."
        actions={
          <Link
            href="/dashboard/add-equipment"
            className="inline-flex h-9 items-center gap-1.5 rounded-lg bg-primary px-4 text-[12px] font-semibold text-primary-foreground transition hover:bg-primary/90"
          >
            <Plus className="size-3.5" /> Add equipment
          </Link>
        }
      />

      <div className="grid gap-4 sm:grid-cols-3">
        <StatCard label="Total listings" value={items.length} hint="Everything you own" icon={Package} />
        <StatCard label="Live listings" value={counts.approved} hint="Visible in the catalogue" icon={ShieldCheck} />
        <StatCard label="Awaiting review" value={counts.pending} hint="Admin approval pending" icon={Package} />
      </div>

      <div className="flex items-center gap-1 overflow-x-auto border-b border-border pb-0">
        {TABS.map((option) => {
          const count = option.value === "all" ? items.length : counts[option.value] || 0;
          return (
            <button
              key={option.value}
              type="button"
              onClick={() => setTab(option.value)}
              className={`relative flex shrink-0 items-center gap-1.5 px-3 py-2.5 text-[12px] font-medium transition ${
                tab === option.value ? "text-primary" : "text-muted-foreground hover:text-foreground"
              }`}
            >
              {option.label}
              <span
                className={`rounded-full px-1.5 py-0.5 font-mono text-[8.5px] ${
                  tab === option.value ? "bg-primary/12 text-primary" : "bg-secondary text-muted-foreground"
                }`}
              >
                {count}
              </span>
              {tab === option.value && <span className="absolute inset-x-3 -bottom-px h-0.5 bg-primary" />}
            </button>
          );
        })}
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
          title="Could not load your equipment"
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
      ) : visible.length === 0 ? (
        <EmptyState
          icon={Package}
          title={items.length === 0 ? "You haven't listed equipment yet" : "Nothing in this status"}
          description={
            items.length === 0
              ? "Add your first item and it will appear here while it waits for admin approval."
              : "Switch tabs to see the rest of your listings."
          }
          action={items.length === 0 ? <EmptyStateLink href="/dashboard/add-equipment">Add equipment</EmptyStateLink> : null}
        />
      ) : (
        <div className="overflow-hidden rounded-xl border border-border bg-card">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[820px] text-left text-[12px]">
              <thead>
                <tr className="border-b border-border bg-secondary/40 font-mono text-[8.5px] uppercase tracking-[0.14em] text-muted-foreground">
                  <th className="px-4 py-2.5 font-medium">Name</th>
                  <th className="px-4 py-2.5 font-medium">Category</th>
                  <th className="px-4 py-2.5 font-medium">Price</th>
                  <th className="px-4 py-2.5 font-medium">Quantity</th>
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
                          <p className="max-w-52 truncate font-medium">{item.name}</p>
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
                    <td className="px-4 py-3 text-[11px] text-muted-foreground">{item.quantity} unit(s)</td>
                    <td className="px-4 py-3">
                      <StatusBadge status={item.status} />
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex items-center justify-end gap-1.5">
                        <button
                          type="button"
                          onClick={() => setEditing(item)}
                          className="inline-flex h-7 items-center gap-1 rounded-md border border-border px-2 text-[10px] font-medium text-muted-foreground transition hover:border-primary/40 hover:text-primary"
                        >
                          <Pencil className="size-3" /> Update
                        </button>
                        <button
                          type="button"
                          onClick={() => remove(item)}
                          className="inline-grid size-7 place-items-center rounded-md border border-destructive/20 text-destructive transition hover:bg-destructive/10"
                          aria-label="Delete listing"
                        >
                          <Trash2 className="size-3" />
                        </button>
                        <Link
                          href={`/equipment/${item.id}`}
                          className="inline-grid size-7 place-items-center rounded-md border border-border text-muted-foreground transition hover:border-primary/40 hover:text-primary"
                          aria-label="View details"
                        >
                          <ArrowUpRight className="size-3" />
                        </Link>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      <EditEquipmentDialog
        open={Boolean(editing)}
        item={editing}
        onClose={() => setEditing(null)}
        onSaved={refetch}
      />
    </div>
  );
}
