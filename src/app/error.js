"use client";

import { useEffect } from "react";
import Link from "next/link";
import { AlertTriangle, Home, RotateCcw } from "lucide-react";

export default function AppError({ error, retry }) {
  useEffect(() => {
    console.error("Route error:", error);
  }, [error]);

  return (
    <div className="container-x flex min-h-[60vh] items-center justify-center py-16">
      <div className="mx-auto max-w-lg text-center">
        <span className="mx-auto grid size-14 place-items-center rounded-2xl border border-border bg-secondary text-primary">
          <AlertTriangle className="size-6" />
        </span>
        <h1 className="display mt-5 text-3xl">This page hit a snag.</h1>
        <p className="mx-auto mt-2 max-w-md text-[13px] leading-6 text-muted-foreground">
          We couldn&apos;t finish rendering this view. Try again — if the problem
          continues, refresh the page or head back home.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          <button
            type="button"
            onClick={() => retry()}
            className="inline-flex h-10 items-center gap-1.5 rounded-lg bg-primary px-4 text-[12.5px] font-semibold text-primary-foreground transition hover:bg-primary/90"
          >
            <RotateCcw className="size-3.5" /> Try again
          </button>
          <Link
            href="/"
            className="inline-flex h-10 items-center gap-1.5 rounded-lg border border-border px-4 text-[12.5px] font-semibold transition hover:border-primary/40 hover:text-primary"
          >
            <Home className="size-3.5" /> Back home
          </Link>
        </div>
      </div>
    </div>
  );
}
