"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, ArrowUpRight, BadgeCheck, MapPin, Search, Star, Wrench } from "lucide-react";
import { formatCurrency, rentalUnitLabel } from "@/lib/format";

const POPULAR = [
  { label: "Excavator", query: "excavator" },
  { label: "Camera kit", query: "camera" },
  { label: "Cargo van", query: "van" },
  { label: "Projector", query: "projector" },
];

export default function HeroBanner({ featured }) {
  const router = useRouter();
  const reduceMotion = useReducedMotion();

  const fade = {
    hidden: { opacity: 0, y: reduceMotion ? 0 : 18 },
    show: { opacity: 1, y: 0 },
  };

  const submitSearch = (event) => {
    event.preventDefault();
    const value = new FormData(event.currentTarget).get("search")?.toString().trim();
    router.push(value ? `/all-equipment?search=${encodeURIComponent(value)}` : "/all-equipment");
  };

  return (
    <section className="relative overflow-hidden border-b border-border bg-paper blueprint">
      <div className="pointer-events-none absolute -right-24 -top-24 size-72 rounded-full bg-primary/10 blur-3xl" />
      <div className="container-x relative grid items-center gap-12 py-12 lg:grid-cols-[1.08fr_0.92fr] lg:gap-14 lg:py-20">
        <motion.div initial="hidden" animate="show" transition={{ staggerChildren: 0.09 }}>
          <motion.div variants={fade} transition={{ duration: 0.5 }}>
            <span className="inline-flex items-center gap-2 rounded-full border border-primary/25 bg-primary/8 px-3 py-1.5 font-mono text-[9.5px] uppercase tracking-[0.2em] text-primary">
              <span className="relative flex size-1.5">
                <span className="absolute inline-flex size-full animate-ping rounded-full bg-primary/60" />
                <span className="relative inline-flex size-1.5 rounded-full bg-primary" />
              </span>
              Peer-to-peer equipment marketplace
            </span>
          </motion.div>

          <motion.h1
            variants={fade}
            transition={{ duration: 0.55 }}
            className="display mt-6 max-w-[15ch] text-[2.65rem] leading-[0.98] tracking-[-0.045em] sm:text-6xl lg:text-[4.15rem]"
          >
            Rent the right gear.{" "}
            <span className="relative whitespace-nowrap text-primary">
              Build what matters.
              <svg
                viewBox="0 0 300 12"
                className="absolute -bottom-1.5 left-0 w-full text-primary/35"
                fill="none"
                aria-hidden="true"
              >
                <path d="M2 9C60 3 140 2 298 6" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
              </svg>
            </span>
          </motion.h1>

          <motion.p
            variants={fade}
            transition={{ duration: 0.55 }}
            className="mt-6 max-w-lg text-[14.5px] leading-6 text-muted-foreground"
          >
            Verified construction, camera, farm and event equipment from owners
            near you. Transparent day rates, secure checkout, zero repair bills.
          </motion.p>

          <motion.form
            variants={fade}
            transition={{ duration: 0.55 }}
            onSubmit={submitSearch}
            className="mt-7 flex max-w-xl flex-col gap-2 rounded-xl border border-border bg-card p-2 shadow-[0_20px_50px_-38px_rgba(35,25,15,0.5)] sm:flex-row"
          >
            <label className="flex min-w-0 flex-1 items-center gap-2.5 rounded-lg px-2.5">
              <Search className="size-4 shrink-0 text-muted-foreground" />
              <input
                name="search"
                placeholder="Search excavators, cameras, projectors…"
                className="h-10 w-full min-w-0 bg-transparent text-[13px] outline-none placeholder:text-muted-foreground/70"
                aria-label="Search equipment"
              />
            </label>
            <button
              type="submit"
              className="inline-flex h-10 shrink-0 items-center justify-center gap-2 rounded-lg bg-primary px-5 text-[13px] font-semibold text-primary-foreground transition hover:bg-primary/90"
            >
              Find gear <ArrowRight className="size-4" />
            </button>
          </motion.form>

          <motion.div
            variants={fade}
            transition={{ duration: 0.55 }}
            className="mt-4 flex flex-wrap items-center gap-2 text-[11px] text-muted-foreground"
          >
            <span className="font-mono uppercase tracking-[0.14em]">Popular:</span>
            {POPULAR.map((item) => (
              <Link
                key={item.label}
                href={`/all-equipment?search=${encodeURIComponent(item.query)}`}
                className="rounded-full border border-border bg-card px-2.5 py-1 transition hover:border-primary/40 hover:text-primary"
              >
                {item.label}
              </Link>
            ))}
          </motion.div>

          <motion.div
            variants={fade}
            transition={{ duration: 0.55 }}
            className="mt-9 grid max-w-lg grid-cols-3 divide-x divide-border border-y border-border py-4"
          >
            {[
              { value: "1.2k+", label: "Listings" },
              { value: "860+", label: "Verified owners" },
              { value: "4.9/5", label: "Renter rating" },
            ].map((stat) => (
              <div key={stat.label} className="px-3 first:pl-0">
                <p className="font-heading text-xl font-semibold tracking-tight">{stat.value}</p>
                <p className="mt-0.5 font-mono text-[8.5px] uppercase tracking-[0.14em] text-muted-foreground">
                  {stat.label}
                </p>
              </div>
            ))}
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: reduceMotion ? 0 : 24, rotate: reduceMotion ? 0 : -1.5 }}
          animate={{ opacity: 1, y: 0, rotate: 0 }}
          transition={{ duration: 0.7, delay: 0.12 }}
          className="relative mx-auto w-full max-w-lg"
        >
          <div className="absolute -left-4 top-10 z-10 hidden rounded-lg border border-border bg-card px-3 py-2 shadow-lg sm:block">
            <div className="flex items-center gap-1.5">
              <span className="grid size-5 place-items-center rounded-full bg-emerald-500/15 text-emerald-600">
                <BadgeCheck className="size-3" />
              </span>
              <p className="text-[10.5px] font-semibold">Owner verified</p>
            </div>
            <p className="mt-1 font-mono text-[8.5px] uppercase tracking-[0.12em] text-muted-foreground">
              ID + ownership checked
            </p>
          </div>

          <div className="overflow-hidden rounded-2xl border border-border bg-card p-2 shadow-[0_35px_70px_-45px_rgba(30,20,10,0.6)]">
            <div className="relative aspect-[5/4] overflow-hidden rounded-xl bg-secondary">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={
                  featured?.image ||
                  "https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=1200&q=80"
                }
                alt={featured?.name || "Featured construction equipment"}
                className="size-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink/75 via-ink/10 to-transparent" />
              <div className="absolute inset-x-4 bottom-4 flex items-end justify-between gap-3 text-white">
                <div className="min-w-0">
                  <p className="font-mono text-[8.5px] uppercase tracking-[0.18em] text-white/60">
                    Featured · ready to rent
                  </p>
                  <p className="mt-1 truncate font-heading text-lg font-semibold">
                    {featured?.name || "CAT 320 Excavator"}
                  </p>
                  <p className="mt-1 flex items-center gap-1 text-[10.5px] text-white/60">
                    <MapPin className="size-3" /> {featured?.location || "Dhanmondi, Dhaka"}
                  </p>
                </div>
                <span className="shrink-0 rounded-lg bg-primary px-2.5 py-1.5 font-mono text-[10px] font-semibold text-primary-foreground">
                  {featured ? `${formatCurrency(featured.price)}/${rentalUnitLabel(featured.rentalType)}` : "$180/day"}
                </span>
              </div>
              <span className="absolute left-3 top-3 rounded-md bg-white/10 px-2 py-1 font-mono text-[8.5px] uppercase tracking-[0.16em] text-white backdrop-blur">
                Live listing
              </span>
            </div>

            <div className="flex items-center justify-between gap-4 px-3 py-3">
              <div className="flex items-center gap-1">
                {[1, 2, 3, 4, 5].map((star) => (
                  <Star key={star} className="size-3 fill-primary text-primary" />
                ))}
                <span className="ml-1 text-[10px] text-muted-foreground">4.9 (132 rentals)</span>
              </div>
              <Link
                href={featured ? `/equipment/${featured.id}` : "/all-equipment"}
                className="inline-flex items-center gap-1 text-[11px] font-semibold text-primary hover:underline"
              >
                View listing <ArrowUpRight className="size-3" />
              </Link>
            </div>
          </div>

          <div className="absolute -bottom-5 -right-2 hidden rotate-2 items-center gap-2 rounded-lg border border-border bg-card px-3 py-2 shadow-lg sm:flex">
            <span className="grid size-8 place-items-center rounded-md bg-primary/12 text-primary">
              <Wrench className="size-4" />
            </span>
            <div>
              <p className="text-[10.5px] font-semibold">Insured handover</p>
              <p className="font-mono text-[8px] uppercase tracking-[0.12em] text-muted-foreground">
                Every booking protected
              </p>
            </div>
          </div>
        </motion.div>
      </div>

      <div className="border-t border-border bg-card/55">
        <div className="flex overflow-hidden py-2.5">
          <div className="flex shrink-0 animate-marquee items-center gap-8 pr-8">
            {["Construction", "Photography", "Vehicles", "Agriculture", "Events", "Electronics", "Power tools", "Audio"].map((label) => (
              <span key={label} className="flex items-center gap-8 font-mono text-[9px] uppercase tracking-[0.24em] text-muted-foreground/80">
                {label}
                <span className="size-1 rotate-45 bg-primary/50" />
              </span>
            ))}
          </div>
          <div aria-hidden="true" className="flex shrink-0 animate-marquee items-center gap-8 pr-8">
            {["Construction", "Photography", "Vehicles", "Agriculture", "Events", "Electronics", "Power tools", "Audio"].map((label) => (
              <span key={label} className="flex items-center gap-8 font-mono text-[9px] uppercase tracking-[0.24em] text-muted-foreground/80">
                {label}
                <span className="size-1 rotate-45 bg-primary/50" />
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
