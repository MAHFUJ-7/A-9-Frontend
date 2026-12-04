import Link from "next/link";
import { Suspense } from "react";
import { ChevronLeft, ChevronRight, PackageSearch, SlidersHorizontal } from "lucide-react";
import AmbientBackdrop from "@/components/layout/AmbientBackdrop";
import { apiFetch } from "@/lib/api";
import EquipmentFilters from "@/components/equipment/EquipmentFilters";
import EquipmentCard from "@/components/equipment/EquipmentCard";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "All equipment",
  description:
    "Browse verified construction, photography, agriculture, vehicle, event and electronics equipment available for rent.",
};

const PAGE_SIZE = 9;

function first(value) {
  return Array.isArray(value) ? value[0] : value;
}

function buildQuery(searchParams, page) {
  const params = new URLSearchParams();
  ["search", "category", "rentalType", "availability", "minPrice", "maxPrice", "sort"].forEach((key) => {
    const value = first(searchParams[key]);
    if (value) params.set(key, value);
  });
  params.set("limit", String(PAGE_SIZE));
  params.set("page", String(page));
  return params.toString();
}

function pageHref(searchParams, page) {
  const params = new URLSearchParams();
  Object.entries(searchParams).forEach(([key, value]) => {
    if (key === "page") return;
    const resolved = first(value);
    if (resolved) params.set(key, resolved);
  });
  if (page > 1) params.set("page", String(page));
  const query = params.toString();
  return `/all-equipment${query ? `?${query}` : ""}`;
}

export default async function AllEquipmentPage({ searchParams }) {
  const resolved = await searchParams;
  const page = Math.max(1, Number(first(resolved.page)) || 1);

  let result = { items: [], total: 0, page: 1, totalPages: 1 };
  let failed = false;
  try {
    result = await apiFetch(`/api/equipment?${buildQuery(resolved, page)}`);
  } catch {
    failed = true;
  }

  const items = Array.isArray(result.items) ? result.items : [];
  const total = result.total || 0;
  const totalPages = result.totalPages || 1;
  const currentPage = result.page || page;
  const searchTerm = first(resolved.search);

  const pageNumbers = Array.from({ length: totalPages }, (_, index) => index + 1).filter(
    (number) =>
      number === 1 ||
      number === totalPages ||
      Math.abs(number - currentPage) <= 1,
  );

  return (
    <>
      <AmbientBackdrop />
      <section className="relative overflow-hidden border-b border-border">
        <div className="container-x py-10 sm:py-14">
          <nav className="flex items-center gap-1.5 font-mono text-[9.5px] uppercase tracking-[0.16em] text-muted-foreground">
            <Link href="/" className="transition hover:text-primary">
              Home
            </Link>
            <span className="text-border">/</span>
            <span className="text-foreground">Equipment</span>
          </nav>
          <div className="mt-5 flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="eyebrow">
                <span className="h-px w-6 bg-primary/70" />
                The catalogue
              </p>
              <h1 className="display mt-3 max-w-2xl text-4xl leading-[1.03] sm:text-5xl">
                {searchTerm ? (
                  <>
                    Results for <span className="text-primary">&ldquo;{searchTerm}&rdquo;</span>
                  </>
                ) : (
                  <>Equipment ready for the work.</>
                )}
              </h1>
              <p className="mt-3 max-w-xl text-[13.5px] leading-6 text-muted-foreground">
                Search by name, category or location. Every listing is reviewed and
                approved by an admin before it appears here.
              </p>
            </div>
            <div className="flex items-center gap-3 rounded-lg border border-border bg-card px-4 py-3">
              <span className="grid size-9 place-items-center rounded-lg bg-primary/12 text-primary">
                <PackageSearch className="size-4" />
              </span>
              <div>
                <p className="font-heading text-lg font-semibold leading-none">{total}</p>
                <p className="mt-1 font-mono text-[8.5px] uppercase tracking-[0.14em] text-muted-foreground">
                  approved listings
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="container-x py-8 lg:py-10">
        <Suspense
          fallback={
            <div className="h-[126px] animate-pulse rounded-xl border border-border bg-card" />
          }
        >
          <EquipmentFilters />
        </Suspense>

        <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-b border-border pb-4">
          <p className="flex items-center gap-2 text-[12px] text-muted-foreground">
            <SlidersHorizontal className="size-3.5 text-primary" />
            {failed ? (
              "Live inventory is temporarily unavailable."
            ) : total === 0 ? (
              "No equipment matches these filters."
            ) : (
              <>
                Showing{" "}
                <span className="font-medium text-foreground">
                  {(currentPage - 1) * PAGE_SIZE + 1}–{Math.min(currentPage * PAGE_SIZE, total)}
                </span>{" "}
                of <span className="font-medium text-foreground">{total}</span> listings
              </>
            )}
          </p>
          <p className="font-mono text-[9px] uppercase tracking-[0.14em] text-muted-foreground">
            Page {currentPage} / {totalPages}
          </p>
        </div>

        {failed ? (
          <div className="mt-10 rounded-xl border border-dashed border-border bg-card px-6 py-16 text-center">
            <h2 className="font-heading text-lg font-semibold">The catalogue is taking a short break</h2>
            <p className="mx-auto mt-2 max-w-md text-[13px] leading-5 text-muted-foreground">
              We couldn&apos;t reach the inventory service. Please refresh in a moment — your
              filters will be kept in the URL.
            </p>
            <Link
              href={pageHref(resolved, currentPage)}
              className="mt-5 inline-flex h-9 items-center rounded-lg bg-primary px-4 text-[12.5px] font-semibold text-primary-foreground"
            >
              Try again
            </Link>
          </div>
        ) : items.length === 0 ? (
          <div className="mt-10 flex flex-col items-center justify-center rounded-xl border border-dashed border-border bg-card px-6 py-16 text-center">
            <span className="grid size-12 place-items-center rounded-xl border border-border bg-secondary text-primary">
              <PackageSearch className="size-5" />
            </span>
            <h2 className="mt-4 font-heading text-lg font-semibold">No gear found — yet</h2>
            <p className="mt-2 max-w-md text-[13px] leading-5 text-muted-foreground">
              Try a broader search, clear a filter or explore another category. New
              equipment is added as owners list it.
            </p>
            <Link
              href="/all-equipment"
              className="mt-5 inline-flex h-9 items-center rounded-lg bg-primary px-4 text-[12.5px] font-semibold text-primary-foreground"
            >
              Clear filters
            </Link>
          </div>
        ) : (
          <div className="mt-7 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {items.map((item) => (
              <EquipmentCard key={item.id} item={item} />
            ))}
          </div>
        )}

        {!failed && totalPages > 1 && (
          <nav className="mt-10 flex items-center justify-center gap-1.5" aria-label="Pagination">
            <Link
              href={pageHref(resolved, Math.max(1, currentPage - 1))}
              aria-disabled={currentPage === 1}
              className={`grid size-9 place-items-center rounded-lg border border-border bg-card transition hover:border-primary/40 hover:text-primary ${
                currentPage === 1 ? "pointer-events-none opacity-40" : ""
              }`}
            >
              <ChevronLeft className="size-4" />
            </Link>
            {pageNumbers.map((number, index) => {
              const previous = pageNumbers[index - 1];
              return (
                <span key={number} className="flex items-center gap-1.5">
                  {previous && number - previous > 1 && (
                    <span className="px-1 text-muted-foreground">…</span>
                  )}
                  <Link
                    href={pageHref(resolved, number)}
                    aria-current={number === currentPage ? "page" : undefined}
                    className={`grid size-9 place-items-center rounded-lg border text-[12px] font-medium transition ${
                      number === currentPage
                        ? "border-primary bg-primary text-primary-foreground"
                        : "border-border bg-card hover:border-primary/40 hover:text-primary"
                    }`}
                  >
                    {number}
                  </Link>
                </span>
              );
            })}
            <Link
              href={pageHref(resolved, Math.min(totalPages, currentPage + 1))}
              aria-disabled={currentPage === totalPages}
              className={`grid size-9 place-items-center rounded-lg border border-border bg-card transition hover:border-primary/40 hover:text-primary ${
                currentPage === totalPages ? "pointer-events-none opacity-40" : ""
              }`}
            >
              <ChevronRight className="size-4" />
            </Link>
          </nav>
        )}
      </section>
    </>
  );
}
