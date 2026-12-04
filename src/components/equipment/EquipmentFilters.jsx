"use client";

import { useState } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { ChevronDown, RotateCcw, Search, SlidersHorizontal } from "lucide-react";
import { CATEGORIES, RENTAL_TYPES } from "@/lib/categories";

export default function EquipmentFilters() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const [search, setSearch] = useState(searchParams.get("search") || "");
  const [minPrice, setMinPrice] = useState(searchParams.get("minPrice") || "");
  const [maxPrice, setMaxPrice] = useState(searchParams.get("maxPrice") || "");

  const current = {
    category: searchParams.get("category") || "",
    rentalType: searchParams.get("rentalType") || "",
    availability: searchParams.get("availability") || "",
    sort: searchParams.get("sort") || "newest",
  };

  const push = (updates) => {
    const params = new URLSearchParams(searchParams.toString());
    Object.entries(updates).forEach(([key, value]) => {
      if (value) params.set(key, value);
      else params.delete(key);
    });
    params.delete("page");
    router.push(`${pathname}${params.toString() ? `?${params.toString()}` : ""}`);
  };

  const submitSearch = (event) => {
    event.preventDefault();
    push({ search: search.trim() });
  };

  // Price inputs are committed on blur / Enter so the list does not refetch on
  // every keystroke. A reversed range is silently swapped instead of erroring.
  const applyPrice = () => {
    let low = minPrice.trim();
    let high = maxPrice.trim();
    if (low && high && Number(low) > Number(high)) {
      [low, high] = [high, low];
    }
    setMinPrice(low);
    setMaxPrice(high);
    if (low === (searchParams.get("minPrice") || "") && high === (searchParams.get("maxPrice") || "")) {
      return;
    }
    push({ minPrice: low, maxPrice: high });
  };

  const priceKeyDown = (event) => {
    if (event.key === "Enter") {
      event.preventDefault();
      applyPrice();
    }
  };

  const hasFilters =
    current.category ||
    current.rentalType ||
    current.availability ||
    current.sort !== "newest" ||
    searchParams.get("search") ||
    searchParams.get("minPrice") ||
    searchParams.get("maxPrice");

  const reset = () => {
    setSearch("");
    setMinPrice("");
    setMaxPrice("");
    router.push(pathname);
  };

  return (
    <div className="rounded-xl border border-border bg-card p-3">
      <form onSubmit={submitSearch} className="flex flex-col gap-2">
        <div className="flex gap-2">
          <label className="flex min-w-0 flex-1 items-center gap-2 rounded-lg border border-input bg-background px-3">
            <Search className="size-4 shrink-0 text-muted-foreground" />
            <input
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search by name, category or location…"
              className="h-10 w-full min-w-0 bg-transparent text-[13px] outline-none placeholder:text-muted-foreground/70"
              aria-label="Search equipment"
            />
          </label>
          <button
            type="submit"
            className="inline-flex h-10 shrink-0 items-center gap-1.5 rounded-lg bg-primary px-4 text-[12.5px] font-semibold text-primary-foreground transition hover:bg-primary/90"
          >
            <SlidersHorizontal className="size-3.5" />
            <span className="hidden sm:inline">Apply</span>
          </button>
        </div>

        <div className="grid grid-cols-2 gap-2 lg:grid-cols-3">
          <label className="relative">
            <span className="sr-only">Category</span>
            <select
              value={current.category}
              onChange={(event) => push({ category: event.target.value })}
              className="field-input h-10 appearance-none pr-8 text-[12px]"
            >
              <option value="">All categories</option>
              {CATEGORIES.map((category) => (
                <option key={category.name} value={category.name}>
                  {category.short}
                </option>
              ))}
            </select>
            <ChevronDown className="pointer-events-none absolute right-2.5 top-3 size-3.5 text-muted-foreground" />
          </label>

          <label className="relative">
            <span className="sr-only">Rental type</span>
            <select
              value={current.rentalType}
              onChange={(event) => push({ rentalType: event.target.value })}
              className="field-input h-10 appearance-none pr-8 text-[12px]"
            >
              <option value="">Any rental type</option>
              {RENTAL_TYPES.map((type) => (
                <option key={type.value} value={type.value}>
                  {type.label}
                </option>
              ))}
            </select>
            <ChevronDown className="pointer-events-none absolute right-2.5 top-3 size-3.5 text-muted-foreground" />
          </label>

          <label className="relative">
            <span className="sr-only">Availability</span>
            <select
              value={current.availability}
              onChange={(event) => push({ availability: event.target.value })}
              className="field-input h-10 appearance-none pr-8 text-[12px]"
            >
              <option value="">Any availability</option>
              <option value="available">Available now</option>
              <option value="unavailable">Booked out</option>
            </select>
            <ChevronDown className="pointer-events-none absolute right-2.5 top-3 size-3.5 text-muted-foreground" />
          </label>

          <label className="flex items-center gap-1.5 rounded-lg border border-input bg-background px-2.5">
            <span className="shrink-0 font-mono text-[9px] uppercase tracking-[0.12em] text-muted-foreground">
              Min $
            </span>
            <input
              type="number"
              min="0"
              inputMode="numeric"
              value={minPrice}
              onChange={(event) => setMinPrice(event.target.value)}
              onBlur={applyPrice}
              onKeyDown={priceKeyDown}
              placeholder="0"
              className="h-10 w-full min-w-0 bg-transparent text-[12px] outline-none placeholder:text-muted-foreground/60"
              aria-label="Minimum price"
            />
          </label>

          <label className="flex items-center gap-1.5 rounded-lg border border-input bg-background px-2.5">
            <span className="shrink-0 font-mono text-[9px] uppercase tracking-[0.12em] text-muted-foreground">
              Max $
            </span>
            <input
              type="number"
              min="0"
              inputMode="numeric"
              value={maxPrice}
              onChange={(event) => setMaxPrice(event.target.value)}
              onBlur={applyPrice}
              onKeyDown={priceKeyDown}
              placeholder="Any"
              className="h-10 w-full min-w-0 bg-transparent text-[12px] outline-none placeholder:text-muted-foreground/60"
              aria-label="Maximum price"
            />
          </label>

          <label className="relative">
            <span className="sr-only">Sort</span>
            <select
              value={current.sort}
              onChange={(event) => push({ sort: event.target.value })}
              className="field-input h-10 appearance-none pr-8 text-[12px]"
            >
              <option value="newest">Newest first</option>
              <option value="price_asc">Price: low to high</option>
              <option value="price_desc">Price: high to low</option>
              <option value="name_asc">Name: A to Z</option>
              <option value="name_desc">Name: Z to A</option>
            </select>
            <ChevronDown className="pointer-events-none absolute right-2.5 top-3 size-3.5 text-muted-foreground" />
          </label>
        </div>
      </form>

      {hasFilters && (
        <div className="mt-2 flex items-center justify-between border-t border-border pt-2">
          <p className="font-mono text-[9.5px] uppercase tracking-[0.14em] text-muted-foreground">
            Filters applied
          </p>
          <button
            type="button"
            onClick={reset}
            className="inline-flex items-center gap-1 text-[11px] font-medium text-muted-foreground transition hover:text-primary"
          >
            <RotateCcw className="size-3" /> Reset all
          </button>
        </div>
      )}
    </div>
  );
}
