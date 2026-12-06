"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { BadgeCheck, Loader2, Mail, Save, ShieldCheck, Store, UserRound, XCircle } from "lucide-react";
import { useApi } from "@/hooks/use-api";
import { authFetch } from "@/lib/client-api";
import { updateUser, useSession } from "@/lib/auth-client";
import { formatDate } from "@/lib/format";
import { ROLE_LABELS, normalizeRole } from "@/lib/roles";
import PageHeader from "@/components/dashboard/PageHeader";
import ImageUploader from "@/components/equipment/ImageUploader";
import EmptyState from "@/components/ui-bits/EmptyState";

export default function ProfileView() {
  const router = useRouter();
  const { data: session, refetch: refetchSession } = useSession();
  const { data, loading, error, refetch } = useApi("/api/users/me");
  const [saving, setSaving] = useState(false);
  const [upgrading, setUpgrading] = useState(false);
  const [form, setForm] = useState({ name: "", image: "", phone: "", address: "" });

  useEffect(() => {
    if (data) {
      setForm({
        name: data.name || "",
        image: data.image || "",
        phone: data.phone || "",
        address: data.address || "",
      });
    }
  }, [data]);

  const role = normalizeRole(data?.role || session?.user?.role);

  const becomeOwner = async () => {
    setUpgrading(true);
    try {
      await authFetch("/api/users/me/become-owner", { method: "PATCH" });
      toast.success("Owner tools enabled. Taking you to your listings.");
      refetchSession?.();
      router.push("/dashboard/overview");
      router.refresh();
    } catch (err) {
      toast.error(err.message || "Could not enable owner tools.");
    } finally {
      setUpgrading(false);
    }
  };

  const save = async (event) => {
    event.preventDefault();
    if (!form.name.trim()) {
      toast.error("Your name cannot be empty.");
      return;
    }
    setSaving(true);
    try {
      await authFetch("/api/users/me", {
        method: "PATCH",
        body: JSON.stringify(form),
      });
      await updateUser({ name: form.name.trim(), image: form.image.trim() || "" });
      toast.success("Profile updated.");
      refetch();
      refetchSession?.();
      router.refresh();
    } catch (err) {
      toast.error(err.message || "Could not update your profile.");
    } finally {
      setSaving(false);
    }
  };


  if (loading) {
    return (
      <div className="space-y-6">
        <div className="h-24 animate-pulse rounded-xl border border-border bg-card" />
        <div className="grid gap-5 lg:grid-cols-[0.8fr_1.2fr]">
          <div className="h-80 animate-pulse rounded-xl border border-border bg-card" />
          <div className="h-96 animate-pulse rounded-xl border border-border bg-card" />
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <EmptyState
        icon={XCircle}
        title="Could not load your profile"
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
    );
  }

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Account"
        title="My profile"
        description="Keep your contact details current so owners can reach you about handovers."
      />

      <div className="grid gap-5 lg:grid-cols-[0.78fr_1.22fr] lg:items-start">
        <div className="overflow-hidden rounded-xl border border-border bg-card">
          <div className="relative h-24 bg-ink">
            <div className="absolute inset-x-0 -bottom-8 flex justify-center">
              <span className="grid size-16 place-items-center overflow-hidden rounded-xl border-4 border-card bg-brand/20 font-heading text-xl font-bold text-brand-foreground shadow-lg">
                {form.image ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={form.image} alt="" className="size-full object-cover" />
                ) : (
                  (form.name || "U").charAt(0).toUpperCase()
                )}
              </span>
            </div>
          </div>
          <div className="px-5 pb-5 pt-11 text-center">
            <h2 className="font-heading text-lg font-semibold">{data?.name || "Your name"}</h2>
            <p className="mt-0.5 flex items-center justify-center gap-1 text-[11.5px] text-muted-foreground">
              <Mail className="size-3" /> {data?.email}
            </p>
            <span className="mt-2.5 inline-flex items-center gap-1 rounded-full bg-primary/12 px-2.5 py-1 font-mono text-[9px] uppercase tracking-[0.14em] text-primary">
              <BadgeCheck className="size-3" /> {ROLE_LABELS[role]} account
            </span>
            <p className="mt-3 text-[10px] text-muted-foreground">
              Member since {formatDate(data?.createdAt)}
            </p>
          </div>
          <div className="border-t border-border p-3">
            <div className="flex items-start gap-2 rounded-lg bg-secondary/40 p-2.5">
              <ShieldCheck className="mt-0.5 size-3.5 shrink-0 text-primary" />
              <p className="text-[10.5px] leading-4 text-muted-foreground">
                Your email is used for sign-in and booking notifications. Contact support
                if you need to change it.
              </p>
            </div>
          </div>
        </div>

        <div className="space-y-5">
          <form onSubmit={save} className="rounded-xl border border-border bg-card p-5">
            <div className="flex items-center justify-between gap-3 border-b border-border pb-4">
              <div>
                <h2 className="font-heading text-[16px] font-semibold">Profile details</h2>
                <p className="mt-0.5 text-[11px] text-muted-foreground">
                  Shown to owners once a booking is confirmed.
                </p>
              </div>
              <span className="grid size-8 place-items-center rounded-lg bg-secondary text-primary">
                <UserRound className="size-4" />
              </span>
            </div>

            <div className="mt-4 space-y-4">
              <ImageUploader
                variant="avatar"
                value={form.image}
                onChange={(value) => setForm((current) => ({ ...current, image: value }))}
                label="Profile photo"
              />

              <div className="grid gap-3 sm:grid-cols-2">
                <label>
                  <span className="field-label">Full name</span>
                  <input
                    required
                    value={form.name}
                    onChange={(event) => setForm((current) => ({ ...current, name: event.target.value }))}
                    className="field-input"
                  />
                </label>
                <label>
                  <span className="field-label">Email (read-only)</span>
                  <input
                    readOnly
                    value={data?.email || ""}
                    className="field-input cursor-not-allowed bg-secondary/50 text-muted-foreground"
                  />
                </label>
                <label>
                  <span className="field-label">Phone number</span>
                  <input
                    value={form.phone}
                    onChange={(event) => setForm((current) => ({ ...current, phone: event.target.value }))}
                    placeholder="+880 17…"
                    className="field-input"
                  />
                </label>
                <label>
                  <span className="field-label">Address</span>
                  <input
                    value={form.address}
                    onChange={(event) => setForm((current) => ({ ...current, address: event.target.value }))}
                    placeholder="Street, city"
                    className="field-input"
                  />
                </label>
              </div>
            </div>

            <div className="mt-5 flex items-center justify-between gap-3 border-t border-border pt-4">
              <p className="text-[10.5px] text-muted-foreground">
                Changes update your account and booking handover details.
              </p>
              <button
                type="submit"
                disabled={saving}
                className="inline-flex h-9 shrink-0 items-center gap-1.5 rounded-lg bg-primary px-4 text-[12px] font-semibold text-primary-foreground transition hover:bg-primary/90 disabled:opacity-60"
              >
                {saving ? <Loader2 className="size-3.5 animate-spin" /> : <Save className="size-3.5" />}
                {saving ? "Saving…" : "Save changes"}
              </button>
            </div>
          </form>

          {role === "customer" && (
            <div className="relative overflow-hidden rounded-xl border border-border bg-card p-5">
              <div className="pointer-events-none absolute -right-10 -top-10 size-32 rounded-full bg-primary/10 blur-2xl" />
              <p className="font-mono text-[9px] uppercase tracking-[0.18em] text-primary">Earn from your gear</p>
              <h2 className="mt-2 font-heading text-lg font-semibold">Want to list equipment?</h2>
              <p className="mt-1.5 max-w-md text-[11.5px] leading-5 text-muted-foreground">
                Owner accounts can list equipment, approve rental requests and view earnings
                analytics. Owner and renter are separate workspaces, so enabling owner tools
                switches your dashboard to the listing side. Contact an admin if you need the
                role reverted.
              </p>
              <button
                type="button"
                onClick={becomeOwner}
                disabled={upgrading}
                className="mt-4 inline-flex h-9 items-center gap-1.5 rounded-lg bg-primary px-4 text-[12px] font-semibold text-primary-foreground transition hover:bg-primary/90 disabled:opacity-60"
              >
                {upgrading ? <Loader2 className="size-3.5 animate-spin" /> : <Store className="size-3.5" />}
                {upgrading ? "Enabling…" : "Enable owner tools"}
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
