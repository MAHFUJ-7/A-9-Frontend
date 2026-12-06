"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  BadgeCheck,
  MapPin,
  Search,
  Star,
} from "lucide-react";
import { formatCurrency, rentalUnitLabel } from "@/lib/format";
import { sizedImage } from "@/lib/image";

const POPULAR = [
  { label: "Excavators", query: "excavator" },
  { label: "Camera kits", query: "camera" },
  { label: "Cargo vans", query: "van" },
  { label: "Projectors", query: "projector" },
];

const STATS = [
  { value: "1.2k+", label: "Ready-to-rent listings" },
  { value: "860+", label: "Verified owners" },
  { value: "4.9/5", label: "Renter rating" },
];

const IMAGE_FALLBACK =
  "https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=1200&q=80";

export default function HeroBanner({ featured }) {
  const router = useRouter();
  const reduceMotion = useReducedMotion();

  const item = featured;
  const listingHref = item?.id ? `/equipment/${item.id}` : "/all-equipment";
  const price = item ? formatCurrency(item.price) : "$180";
  const unit = item ? rentalUnitLabel(item.rentalType) : "day";
  const rise = {
    hidden: { opacity: 0, y: reduceMotion ? 0 : 18 },
    show: { opacity: 1, y: 0 },
  };

  const submitSearch = (event) => {
    event.preventDefault();
    const value = new FormData(event.currentTarget).get("search")?.toString().trim();
    router.push(value ? `/all-equipment?search=${encodeURIComponent(value)}` : "/all-equipment");
  };

  return (
    <section className="relative isolate overflow-hidden bg-background">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-48 -top-56 size-[40rem] rounded-full opacity-20 blur-3xl"
        style={{ background: "radial-gradient(closest-side, var(--ember), transparent)" }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-52 top-1/4 size-[34rem] rounded-full opacity-10 blur-3xl"
        style={{ background: "radial-gradient(closest-side, var(--gold), transparent)" }}
      />

      <div className="container-x relative grid items-center gap-12 pb-14 pt-12 sm:pb-16 sm:pt-16 lg:min-h-[690px] lg:grid-cols-[1fr_0.94fr] lg:gap-16 lg:py-20">
        <motion.div
          initial="hidden"
          animate="show"
          transition={{ staggerChildren: 0.09 }}
          className="relative z-10"
        >
          <motion.div variants={rise} transition={{ duration: 0.45 }}>
            <span className="inline-flex items-center gap-2 rounded-full border border-border bg-card/80 px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.16em] text-muted-foreground shadow-sm backdrop-blur">
              <span className="relative flex size-2">
                <span className="absolute inline-flex size-full animate-ping rounded-full bg-primary/40" />
                <span className="relative inline-flex size-2 rounded-full bg-primary" />
              </span>
              The equipment marketplace
            </span>
          </motion.div>

          <motion.h1
            variants={rise}
            transition={{ duration: 0.5 }}
            className="display mt-7 max-w-[42rem] text-[3.25rem] leading-[0.96] text-foreground sm:text-[4.25rem] lg:text-[5.1rem]"
          >
            Big ideas
            <br />
            need the right <span className="text-primary">gear.</span>
          </motion.h1>

          <motion.p
            variants={rise}
            transition={{ duration: 0.5 }}
            className="mt-6 max-w-[34rem] text-[15px] leading-7 text-muted-foreground sm:text-base"
          >
            Find the professional equipment you need, right when you need it.
            Book from trusted local owners and get straight to work.
          </motion.p>

          <motion.form
            variants={rise}
            transition={{ duration: 0.5 }}
            onSubmit={submitSearch}
            className="mt-8 flex flex-col gap-2 rounded-2xl border border-border bg-card p-2 shadow-[0_20px_60px_-32px_rgba(16,24,40,0.42)] sm:flex-row sm:items-center"
          >
            <label className="flex min-w-0 flex-1 items-center gap-3 rounded-xl px-3">
              <Search className="size-[18px] shrink-0 text-muted-foreground" aria-hidden="true" />
              <input
                name="search"
                placeholder="What are you looking to rent?"
                className="h-12 w-full min-w-0 bg-transparent text-sm text-foreground outline-none placeholder:text-muted-foreground/75"
                aria-label="Search equipment"
              />
            </label>
            <button
              type="submit"
              className="inline-flex h-12 shrink-0 items-center justify-center gap-2 rounded-xl bg-primary px-6 text-sm font-semibold text-primary-foreground shadow-sm transition hover:brightness-110 active:scale-[0.99] sm:w-auto"
            >
              Explore gear <ArrowRight className="size-4" aria-hidden="true" />
            </button>
          </motion.form>

          <motion.div
            variants={rise}
            transition={{ duration: 0.5 }}
            className="mt-4 flex flex-wrap items-center gap-2.5 text-xs"
          >
            <span className="mr-1 font-medium text-muted-foreground">Popular:</span>
            {POPULAR.map((chip) => (
              <Link
                key={chip.label}
                href={`/all-equipment?search=${encodeURIComponent(chip.query)}`}
                className="rounded-full border border-border/80 bg-card/60 px-3 py-1.5 text-muted-foreground transition hover:border-primary/50 hover:text-primary"
              >
                {chip.label}
              </Link>
            ))}
          </motion.div>

          <motion.div
            variants={rise}
            transition={{ duration: 0.5 }}
            className="mt-5"
          >
            <Link
              href="/dashboard/add-equipment"
              className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-foreground transition hover:text-primary"
            >
              Have equipment to share? List it here
              <ArrowUpRight className="size-3.5" aria-hidden="true" />
            </Link>
          </motion.div>

          <motion.dl
            variants={rise}
            transition={{ duration: 0.5 }}
            className="mt-9 grid max-w-[34rem] grid-cols-3 border-t border-border pt-5"
          >
            {STATS.map((stat) => (
              <div key={stat.label} className="pr-3 sm:pr-5">
                <dt className="sr-only">{stat.label}</dt>
                <dd>
                  <span className="block font-heading text-xl font-bold tracking-tight text-foreground sm:text-2xl">
                    {stat.value}
                  </span>
                  <span className="mt-1 block text-[10px] leading-4 text-muted-foreground sm:text-[11px]">
                    {stat.label}
                  </span>
                </dd>
              </div>
            ))}
          </motion.dl>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: reduceMotion ? 0 : 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="relative mx-auto w-full max-w-[34rem] lg:mr-0 lg:max-w-none"
        >
          <div
            aria-hidden="true"
            className="absolute -inset-3 rotate-2 rounded-[2rem] border border-primary/15 bg-primary/[0.035] sm:-inset-4"
          />

          <div className="relative overflow-hidden rounded-[1.65rem] border border-border/70 bg-card p-2 shadow-[0_36px_90px_-42px_rgba(10,20,40,0.55)] sm:rounded-[2rem] sm:p-2.5">
            <div className="relative aspect-[0.94/1] overflow-hidden rounded-[1.25rem] bg-secondary sm:rounded-[1.55rem]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={sizedImage(item?.image || IMAGE_FALLBACK, 900)}
                alt={item?.name || "Featured construction equipment"}
                fetchPriority="high"
                decoding="async"
                className="size-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#08111f]/95 via-[#08111f]/15 to-[#08111f]/10" />

              <div className="absolute left-4 right-4 top-4 flex items-start justify-between gap-3 sm:left-5 sm:right-5 sm:top-5">
                <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-[#08111f]/55 px-3 py-2 text-[10px] font-medium text-white backdrop-blur-md">
                  <span className="size-1.5 rounded-full bg-primary" />
                  Available near you
                </span>
                <span className="inline-flex items-center gap-1 rounded-full bg-white/95 px-2.5 py-2 text-[10px] font-bold text-slate-900 shadow-lg">
                  <BadgeCheck className="size-3.5 text-primary" aria-hidden="true" />
                  Verified
                </span>
              </div>

              <div className="absolute inset-x-5 bottom-5 text-white sm:inset-x-7 sm:bottom-7">
                <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-white/65">
                  Ready for your next project
                </p>
                <div className="mt-2 flex items-end justify-between gap-4">
                  <div className="min-w-0">
                    <p className="line-clamp-2 font-heading text-2xl font-bold leading-tight sm:text-[2rem]">
                      {item?.name || "CAT 320 Excavator"}
                    </p>
                    <p className="mt-2 flex items-center gap-1.5 text-xs text-white/70">
                      <MapPin className="size-3.5 shrink-0" aria-hidden="true" />
                      <span className="truncate">{item?.location || "Dhanmondi, Dhaka"}</span>
                    </p>
                  </div>
                  <Link
                    href={listingHref}
                    aria-label={`View ${item?.name || "featured equipment"}`}
                    className="grid size-11 shrink-0 place-items-center rounded-full bg-white text-slate-900 transition hover:bg-primary hover:text-primary-foreground"
                  >
                    <ArrowUpRight className="size-5" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </div>

            <div className="flex items-center justify-between gap-3 px-3 pb-1 pt-3 sm:px-4 sm:pt-4">
              <div>
                <p className="font-heading text-lg font-bold leading-none text-foreground">
                  {price}
                  <span className="ml-1.5 text-[11px] font-medium text-muted-foreground">
                    / {unit}
                  </span>
                </p>
                <p className="mt-2 flex items-center gap-1.5 text-[11px] text-muted-foreground">
                  <Star className="size-3.5 fill-primary text-primary" aria-hidden="true" />
                  <span className="font-semibold text-foreground">4.9</span>
                  <span>· 132 rentals</span>
                </p>
              </div>
              <p className="text-right text-[10px] leading-4 text-muted-foreground">
                Secure booking
                <br />
                Trusted local owner
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
