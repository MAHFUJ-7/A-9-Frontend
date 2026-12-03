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
  ShieldCheck,
  Star,
} from "lucide-react";
import { formatCurrency, rentalUnitLabel } from "@/lib/format";

const POPULAR = [
  { label: "Excavator", query: "excavator" },
  { label: "Camera kit", query: "camera" },
  { label: "Cargo van", query: "van" },
  { label: "Projector", query: "projector" },
];

const TICKER = [
  "Construction",
  "Photography",
  "Vehicles",
  "Agriculture",
  "Events",
  "Electronics",
  "Power tools",
  "Audio",
];

const STATS = [
  { value: "1.2k+", label: "Live listings" },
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
    hidden: { opacity: 0, y: reduceMotion ? 0 : 20 },
    show: { opacity: 1, y: 0 },
  };

  const submitSearch = (event) => {
    event.preventDefault();
    const value = new FormData(event.currentTarget).get("search")?.toString().trim();
    router.push(value ? `/all-equipment?search=${encodeURIComponent(value)}` : "/all-equipment");
  };

  return (
    <section className="relative overflow-hidden border-b border-border bg-card">
      {/* texture + warm light */}
      <div aria-hidden="true" className="dot-grid pointer-events-none absolute inset-0 opacity-70" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-40 -top-48 size-[38rem] rounded-full opacity-[0.16] blur-3xl"
        style={{ background: "radial-gradient(closest-side, var(--ember), transparent)" }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-32 top-1/2 size-[24rem] rounded-full opacity-[0.10] blur-3xl"
        style={{ background: "radial-gradient(closest-side, var(--ember), transparent)" }}
      />

      <div className="container-x relative grid items-center gap-12 pb-12 pt-10 lg:grid-cols-[1.03fr_0.97fr] lg:gap-16 lg:pb-16 lg:pt-16">
        <motion.div initial="hidden" animate="show" transition={{ staggerChildren: 0.08 }}>
          <motion.div variants={rise} transition={{ duration: 0.45 }}>
            <span className="inline-flex items-center gap-2 rounded-full border border-border bg-background/80 py-1.5 pl-2 pr-3 font-mono text-[9.5px] uppercase tracking-[0.2em] text-muted-foreground backdrop-blur">
              <span className="relative flex size-1.5">
                <span className="absolute inline-flex size-full animate-ping rounded-full bg-ember/60" />
                <span className="relative inline-flex size-1.5 rounded-full bg-ember" />
              </span>
              Peer-to-peer equipment marketplace
            </span>
          </motion.div>

          <motion.h1
            variants={rise}
            transition={{ duration: 0.5 }}
            className="display mt-6 text-[2.7rem] leading-[0.95] text-foreground sm:text-[3.5rem] lg:text-[4.1rem]"
          >
            Rent the gear.
            <br />
            <span className="text-ember-ink">Build the thing.</span>
          </motion.h1>

          <motion.p
            variants={rise}
            transition={{ duration: 0.5 }}
            className="mt-6 max-w-[34rem] text-[14.5px] leading-6 text-muted-foreground"
          >
            Verified equipment from owners around the corner — excavators, cinema
            kits, cargo vans and site tools. Book in minutes, collect the same day.
          </motion.p>

          <motion.form
            variants={rise}
            transition={{ duration: 0.5 }}
            onSubmit={submitSearch}
            className="mt-8 flex flex-col gap-1.5 rounded-2xl border border-border bg-background p-1.5 shadow-[0_24px_50px_-38px_rgba(27,20,16,0.55)] sm:flex-row sm:items-center"
          >
            <label className="flex min-w-0 flex-1 items-center gap-2.5 rounded-xl px-3">
              <Search className="size-4 shrink-0 text-muted-foreground" aria-hidden="true" />
              <input
                name="search"
                placeholder="Search excavators, cameras, projectors…"
                className="h-11 w-full min-w-0 bg-transparent text-[13px] text-foreground outline-none placeholder:text-muted-foreground/70"
                aria-label="Search equipment"
              />
            </label>
            <button
              type="submit"
              className="inline-flex h-11 w-full shrink-0 items-center justify-center gap-2 rounded-xl bg-ember px-5 text-[13px] font-bold text-ember-foreground transition hover:brightness-105 active:scale-[0.99] sm:w-auto"
            >
              Find gear <ArrowRight className="size-4" aria-hidden="true" />
            </button>
          </motion.form>

          <motion.div
            variants={rise}
            transition={{ duration: 0.5 }}
            className="mt-4 flex flex-wrap items-center gap-2 text-[11px]"
          >
            <span className="font-mono uppercase tracking-[0.16em] text-muted-foreground/70">
              Popular
            </span>
            {POPULAR.map((chip) => (
              <Link
                key={chip.label}
                href={`/all-equipment?search=${encodeURIComponent(chip.query)}`}
                className="rounded-full border border-border px-2.5 py-1 text-muted-foreground transition hover:border-ember/50 hover:text-ember-ink"
              >
                {chip.label}
              </Link>
            ))}
          </motion.div>

          <motion.div
            variants={rise}
            transition={{ duration: 0.5 }}
            className="mt-8 flex flex-wrap items-center gap-3"
          >
            <Link
              href="/all-equipment"
              className="inline-flex h-11 items-center gap-2 rounded-xl bg-primary px-5 text-[13px] font-semibold text-primary-foreground transition hover:opacity-90"
            >
              Browse equipment <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
            <Link
              href="/dashboard/add-equipment"
              className="inline-flex h-11 items-center gap-2 rounded-xl border border-border px-5 text-[13px] font-semibold text-foreground transition hover:border-ember/50 hover:text-ember-ink"
            >
              List your equipment <ArrowUpRight className="size-4" aria-hidden="true" />
            </Link>
          </motion.div>

          <motion.dl
            variants={rise}
            transition={{ duration: 0.5 }}
            className="mt-9 grid max-w-[30rem] grid-cols-3 gap-px overflow-hidden rounded-xl border border-border bg-border"
          >
            {STATS.map((stat) => (
              <div key={stat.label} className="bg-background px-4 py-3">
                <dt className="sr-only">{stat.label}</dt>
                <dd>
                  <span className="block font-heading text-lg font-bold tracking-tight text-foreground">
                    {stat.value}
                  </span>
                  <span className="mt-0.5 block font-mono text-[8.5px] uppercase tracking-[0.14em] text-muted-foreground">
                    {stat.label}
                  </span>
                </dd>
              </div>
            ))}
          </motion.dl>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: reduceMotion ? 0 : 26 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.1 }}
          className="relative mx-auto w-full max-w-[27rem] lg:mr-0 lg:max-w-none"
        >
          {/* offset plate behind the frame */}
          <div
            aria-hidden="true"
            className="absolute -right-3 -top-3 hidden size-full rounded-[30px] border border-ember/35 sm:block"
          />

          <div className="relative overflow-hidden rounded-[30px] border border-border bg-background p-2 shadow-[0_44px_90px_-56px_rgba(27,20,16,0.65)]">
            <div className="relative aspect-[4/3.9] overflow-hidden rounded-[24px] bg-secondary">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={item?.image || IMAGE_FALLBACK}
                alt={item?.name || "Featured construction equipment"}
                className="size-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#150f0b] via-[#150f0b]/25 to-[#150f0b]/5" />

              <span className="absolute left-3 top-3 inline-flex items-center gap-1.5 rounded-md bg-black/40 px-2 py-1 font-mono text-[8.5px] uppercase tracking-[0.16em] text-white backdrop-blur">
                <span className="size-1.5 rounded-full bg-ember" />
                Live listing
              </span>

              <div className="absolute inset-x-4 bottom-4 text-white">
                <p className="font-mono text-[8.5px] uppercase tracking-[0.18em] text-ember">
                  Featured this week
                </p>
                <p className="mt-1.5 line-clamp-1 font-heading text-xl font-bold leading-tight">
                  {item?.name || "CAT 320 Excavator"}
                </p>
                <p className="mt-1.5 flex items-center gap-1 text-[11px] text-white/60">
                  <MapPin className="size-3" aria-hidden="true" />
                  {item?.location || "Dhanmondi, Dhaka"}
                </p>
              </div>
            </div>

            {/* price + rating footer, inside the card so nothing overlaps */}
            <div className="flex items-center justify-between gap-3 px-3 pb-1.5 pt-3.5">
              <div>
                <p className="font-heading text-lg font-bold leading-none text-foreground">
                  {price}
                  <span className="ml-1 font-mono text-[9px] font-medium uppercase tracking-[0.1em] text-muted-foreground">
                    / {unit}
                  </span>
                </p>
                <p className="mt-2 flex items-center gap-1.5 text-[10px] text-muted-foreground">
                  <span className="flex items-center gap-0.5">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <Star key={star} className="size-2.5 fill-ember text-ember" aria-hidden="true" />
                    ))}
                  </span>
                  4.9 · 132 rentals
                </p>
              </div>
              <Link
                href={listingHref}
                className="inline-flex h-9 shrink-0 items-center gap-1 rounded-lg bg-primary px-3.5 text-[11.5px] font-semibold text-primary-foreground transition hover:opacity-90"
              >
                View listing <ArrowUpRight className="size-3" aria-hidden="true" />
              </Link>
            </div>
          </div>

          {/* verified owner tag */}
          <div className="absolute -left-3 top-7 z-10 hidden items-center gap-2 rounded-xl border border-border bg-card px-3 py-2 shadow-[0_16px_35px_-22px_rgba(27,20,16,0.65)] sm:flex lg:-left-6">
            <span className="grid size-6 place-items-center rounded-full bg-ember/15 text-ember-ink dark:text-ember">
              <BadgeCheck className="size-3.5" aria-hidden="true" />
            </span>
            <div>
              <p className="text-[10.5px] font-semibold leading-tight text-foreground">
                Owner verified
              </p>
              <p className="mt-0.5 font-mono text-[8px] uppercase tracking-[0.12em] text-muted-foreground">
                ID + ownership checked
              </p>
            </div>
          </div>

          {/* insured handover tag */}
          <div className="absolute -right-2 top-7 z-10 hidden items-center gap-2 rounded-xl border border-border bg-card px-3 py-2 shadow-[0_16px_35px_-22px_rgba(27,20,16,0.65)] sm:flex lg:-right-5">
            <span className="grid size-7 place-items-center rounded-lg bg-ember/12 text-ember-ink dark:text-ember">
              <ShieldCheck className="size-4" aria-hidden="true" />
            </span>
            <div>
              <p className="text-[10.5px] font-semibold leading-tight text-foreground">
                Insured handover
              </p>
              <p className="mt-0.5 font-mono text-[8px] uppercase tracking-[0.12em] text-muted-foreground">
                Every booking protected
              </p>
            </div>
          </div>
        </motion.div>
      </div>

      <div className="relative border-t border-border bg-background/60">
        <div className="flex overflow-hidden py-3">
          {[0, 1].map((copy) => (
            <div
              key={copy}
              aria-hidden={copy === 1}
              className="flex shrink-0 animate-marquee items-center gap-7 pr-7"
            >
              {TICKER.map((label) => (
                <span
                  key={label}
                  className="flex items-center gap-7 font-mono text-[9px] uppercase tracking-[0.24em] text-muted-foreground/70"
                >
                  {label}
                  <span className="size-1 rotate-45 bg-ember/70" />
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
