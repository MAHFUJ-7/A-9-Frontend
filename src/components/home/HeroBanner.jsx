"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, ArrowUpRight, BadgeCheck, MapPin, Search, ShieldCheck, Star } from "lucide-react";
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
    <section className="navy-section relative overflow-hidden">
      {/* grid + glow backdrop */}
      <div className="blueprint-inverse pointer-events-none absolute inset-0" aria-hidden="true" />
      <div
        className="pointer-events-none absolute -right-40 -top-40 size-[34rem] rounded-full opacity-25 blur-3xl"
        style={{ background: "radial-gradient(closest-side, #c5f36a, transparent)" }}
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -bottom-48 -left-32 size-[28rem] rounded-full opacity-15 blur-3xl"
        style={{ background: "radial-gradient(closest-side, #5b8def, transparent)" }}
        aria-hidden="true"
      />

      <div className="container-x relative grid items-center gap-12 py-14 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16 lg:py-24">
        <motion.div initial="hidden" animate="show" transition={{ staggerChildren: 0.09 }}>
          <motion.div variants={fade} transition={{ duration: 0.5 }}>
            <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3 py-1.5 font-mono text-[9.5px] uppercase tracking-[0.2em] text-white/70">
              <span className="relative flex size-1.5">
                <span className="absolute inline-flex size-full animate-ping rounded-full bg-lime/70" />
                <span className="relative inline-flex size-1.5 rounded-full bg-lime" />
              </span>
              Peer-to-peer equipment marketplace
            </span>
          </motion.div>

          <motion.h1
            variants={fade}
            transition={{ duration: 0.55 }}
            className="display mt-6 max-w-[16ch] text-[2.65rem] leading-[1.02] text-white sm:text-6xl lg:text-[4.15rem]"
          >
            Everything You Need to Build.{" "}
            <span className="lime-marker whitespace-nowrap">Ready to Rent.</span>
          </motion.h1>

          <motion.p
            variants={fade}
            transition={{ duration: 0.55 }}
            className="mt-6 max-w-lg text-[14.5px] leading-6 text-white/60"
          >
            Discover reliable equipment from trusted owners. Rent the tools,
            machines, and gear you need — exactly when you need them.
          </motion.p>

          <motion.form
            variants={fade}
            transition={{ duration: 0.55 }}
            onSubmit={submitSearch}
            className="mt-8 flex max-w-xl flex-col gap-2 rounded-xl border border-white/10 bg-white p-2 shadow-[0_24px_60px_-30px_rgba(0,0,0,0.6)] sm:flex-row"
          >
            <label className="flex min-w-0 flex-1 items-center gap-2.5 rounded-lg px-2.5">
              <Search className="size-4 shrink-0 text-[#87909e]" />
              <input
                name="search"
                placeholder="Search excavators, cameras, projectors…"
                className="h-10 w-full min-w-0 bg-transparent text-[13px] text-[#17202d] outline-none placeholder:text-[#87909e]/70"
                aria-label="Search equipment"
              />
            </label>
            <button
              type="submit"
              className="inline-flex h-10 shrink-0 items-center justify-center gap-2 rounded-lg bg-[#101827] px-5 text-[13px] font-semibold text-[#f7f8f5] transition hover:opacity-90"
            >
              Find gear <ArrowRight className="size-4" />
            </button>
          </motion.form>

          <motion.div
            variants={fade}
            transition={{ duration: 0.55 }}
            className="mt-8 flex flex-wrap items-center gap-3"
          >
            <Link
              href="/all-equipment"
              className="inline-flex h-11 items-center gap-2 rounded-lg bg-lime px-5 text-[13px] font-semibold text-lime-foreground transition hover:opacity-90"
            >
              Explore Equipment <ArrowRight className="size-4" />
            </Link>
            <Link
              href="/dashboard/add-equipment"
              className="inline-flex h-11 items-center gap-2 rounded-lg border border-white/20 px-5 text-[13px] font-semibold text-white transition hover:border-lime/60 hover:text-lime"
            >
              List Your Equipment <ArrowUpRight className="size-4" />
            </Link>
          </motion.div>

          <motion.div
            variants={fade}
            transition={{ duration: 0.55 }}
            className="mt-4 flex flex-wrap items-center gap-2 text-[11px] text-white/50"
          >
            <span className="font-mono uppercase tracking-[0.14em]">Popular:</span>
            {POPULAR.map((item) => (
              <Link
                key={item.label}
                href={`/all-equipment?search=${encodeURIComponent(item.query)}`}
                className="rounded-full border border-white/15 px-2.5 py-1 transition hover:border-lime/60 hover:text-lime"
              >
                {item.label}
              </Link>
            ))}
          </motion.div>

          <motion.div
            variants={fade}
            transition={{ duration: 0.55 }}
            className="mt-10 grid max-w-lg grid-cols-3 divide-x divide-white/10 border-y border-white/10 py-4"
          >
            {[
              { value: "1.2k+", label: "Listings" },
              { value: "860+", label: "Verified owners" },
              { value: "4.9/5", label: "Renter rating" },
            ].map((stat) => (
              <div key={stat.label} className="px-4 first:pl-0">
                <p className="font-heading text-xl font-bold tracking-tight text-white">{stat.value}</p>
                <p className="mt-0.5 font-mono text-[8.5px] uppercase tracking-[0.14em] text-white/45">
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
          <div className="absolute -left-4 top-10 z-10 hidden rounded-lg border border-white/10 bg-[#19263a]/90 px-3 py-2 shadow-xl backdrop-blur sm:block">
            <div className="flex items-center gap-1.5">
              <span className="grid size-5 place-items-center rounded-full bg-lime/20 text-lime">
                <BadgeCheck className="size-3" />
              </span>
              <p className="text-[10.5px] font-semibold text-white">Owner verified</p>
            </div>
            <p className="mt-1 font-mono text-[8.5px] uppercase tracking-[0.12em] text-white/50">
              ID + ownership checked
            </p>
          </div>

          <div className="overflow-hidden rounded-2xl border border-white/10 bg-[#111c2d] p-2 shadow-[0_40px_80px_-40px_rgba(0,0,0,0.8)]">
            <div className="relative aspect-[5/4] overflow-hidden rounded-xl bg-[#19263a]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={
                  featured?.image ||
                  "https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=1200&q=80"
                }
                alt={featured?.name || "Featured construction equipment"}
                className="size-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0b1220]/85 via-[#0b1220]/10 to-transparent" />
              <div className="absolute inset-x-4 bottom-4 flex items-end justify-between gap-3 text-white">
                <div className="min-w-0">
                  <p className="font-mono text-[8.5px] uppercase tracking-[0.18em] text-lime/90">
                    Featured · ready to rent
                  </p>
                  <p className="mt-1 truncate font-heading text-lg font-bold">
                    {featured?.name || "CAT 320 Excavator"}
                  </p>
                  <p className="mt-1 flex items-center gap-1 text-[10.5px] text-white/60">
                    <MapPin className="size-3" /> {featured?.location || "Dhanmondi, Dhaka"}
                  </p>
                </div>
                <span className="shrink-0 rounded-lg bg-lime px-2.5 py-1.5 font-mono text-[10px] font-bold text-lime-foreground">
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
                  <Star key={star} className="size-3 fill-lime text-lime" />
                ))}
                <span className="ml-1 text-[10px] text-white/50">4.9 (132 rentals)</span>
              </div>
              <Link
                href={featured ? `/equipment/${featured.id}` : "/all-equipment"}
                className="inline-flex items-center gap-1 text-[11px] font-semibold text-lime hover:underline"
              >
                View listing <ArrowUpRight className="size-3" />
              </Link>
            </div>
          </div>

          <div className="absolute -bottom-5 -right-2 hidden rotate-2 items-center gap-2 rounded-lg border border-white/10 bg-[#19263a]/90 px-3 py-2 shadow-xl backdrop-blur sm:flex">
            <span className="grid size-8 place-items-center rounded-md bg-lime/15 text-lime">
              <ShieldCheck className="size-4" />
            </span>
            <div>
              <p className="text-[10.5px] font-semibold text-white">Insured handover</p>
              <p className="font-mono text-[8px] uppercase tracking-[0.12em] text-white/50">
                Every booking protected
              </p>
            </div>
          </div>
        </motion.div>
      </div>

      <div className="relative border-t border-white/10">
        <div className="flex overflow-hidden py-2.5">
          <div className="flex shrink-0 animate-marquee items-center gap-8 pr-8">
            {["Construction", "Photography", "Vehicles", "Agriculture", "Events", "Electronics", "Power tools", "Audio"].map((label) => (
              <span key={label} className="flex items-center gap-8 font-mono text-[9px] uppercase tracking-[0.24em] text-white/40">
                {label}
                <span className="size-1 rotate-45 bg-lime/60" />
              </span>
            ))}
          </div>
          <div aria-hidden="true" className="flex shrink-0 animate-marquee items-center gap-8 pr-8">
            {["Construction", "Photography", "Vehicles", "Agriculture", "Events", "Electronics", "Power tools", "Audio"].map((label) => (
              <span key={label} className="flex items-center gap-8 font-mono text-[9px] uppercase tracking-[0.24em] text-white/40">
                {label}
                <span className="size-1 rotate-45 bg-lime/60" />
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
