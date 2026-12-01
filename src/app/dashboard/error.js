"use client";

import { AlertTriangle, RotateCcw } from "lucide-react";

export default function DashboardError({ error, retry }) {
  return (
    <div className="rounded-xl border border-dashed border-border bg-card px-6 py-14 text-center">
      <span className="mx-auto grid size-12 place-items-center rounded-xl border border-border bg-secondary text-primary">
        <AlertTriangle className="size-5" />
      </span>
      <h2 className="mt-4 font-heading text-lg font-semibold">This panel didn&apos;t load</h2>
      <p className="mx-auto mt-2 max-w-md text-[12.5px] leading-5 text-muted-foreground">
        {error?.message || "Something went wrong while loading your dashboard data."}
      </p>
      <button
        type="button"
        onClick={retry}
        className="mt-5 inline-flex h-9 items-center gap-2 rounded-lg bg-primary px-4 text-[12.5px] font-semibold text-primary-foreground"
      >
        <RotateCcw className="size-3.5" /> Try again
      </button>
    </div>
  );
}
