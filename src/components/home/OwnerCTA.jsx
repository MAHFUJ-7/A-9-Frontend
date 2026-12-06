import Link from "next/link";
import { ArrowUpRight, BarChart3, CircleDollarSign, ClipboardCheck } from "lucide-react";

const BENEFITS = [
  {
    icon: CircleDollarSign,
    title: "Earn from idle gear",
    description: "Set your own daily, weekly or monthly rate and keep more of what you earn.",
  },
  {
    icon: ClipboardCheck,
    title: "Approve every request",
    description: "You decide who rents your equipment. Review dates and details before saying yes.",
  },
  {
    icon: BarChart3,
    title: "Track earnings live",
    description: "A simple owner dashboard shows bookings, pending requests and monthly earnings.",
  },
];

export default function OwnerCTA() {
  return (
    <section className="container-x py-16 lg:py-20">
      <div className="relative overflow-hidden rounded-2xl border border-border bg-card">
        <div className="grid lg:grid-cols-2">
          <div className="relative min-h-64 overflow-hidden bg-ink lg:min-h-full">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="https://images.unsplash.com/photo-1581094794329-c8112a89af12?auto=format&fit=crop&w=1200&q=80"
              alt="Equipment owner on site"
              className="absolute inset-0 size-full object-cover opacity-80"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/30 to-transparent" />
            <div className="absolute inset-x-5 bottom-5 rounded-xl border border-white/15 bg-ink/70 p-4 text-white backdrop-blur">
              <p className="font-mono text-[8.5px] uppercase tracking-[0.2em] text-white/50">Owner snapshot</p>
              <div className="mt-2 flex items-end justify-between gap-4">
                <div>
                  <p className="font-heading text-xl font-semibold">$2,840</p>
                  <p className="mt-0.5 text-[10px] text-white/55">earned this month</p>
                </div>
                <div className="text-right">
                  <p className="font-heading text-xl font-semibold">12</p>
                  <p className="mt-0.5 text-[10px] text-white/55">active rentals</p>
                </div>
              </div>
            </div>
          </div>

          <div className="p-7 sm:p-10">
            <p className="eyebrow">
              <span className="h-px w-6 bg-primary/70" />
              For equipment owners
            </p>
            <h2 className="display mt-4 max-w-lg text-3xl leading-[1.08] sm:text-[2.45rem]">
              Have Equipment <span className="brand-marker">Sitting Idle?</span>
            </h2>
            <p className="mt-4 max-w-md text-[13.5px] leading-6 text-muted-foreground">
              Turn your unused equipment into an additional source of income.
              List drills, cameras, tractors or event gear in minutes — we handle
              the secure checkout and booking flow, you handle the handover.
            </p>

            <div className="mt-7 space-y-4">
              {BENEFITS.map((benefit) => (
                <div key={benefit.title} className="flex gap-3">
                  <span className="mt-0.5 grid size-8 shrink-0 place-items-center rounded-lg border border-brand/40 bg-brand/15 text-brand-foreground dark:text-brand">
                    <benefit.icon className="size-4" />
                  </span>
                  <div>
                    <h3 className="text-[13px] font-semibold">{benefit.title}</h3>
                    <p className="mt-0.5 text-[11.5px] leading-5 text-muted-foreground">{benefit.description}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Link
                href="/register"
                className="inline-flex h-10 items-center gap-2 rounded-lg bg-brand px-4 text-[12.5px] font-bold text-brand-foreground transition hover:opacity-90"
              >
                Start Renting Out <ArrowUpRight className="size-3.5" />
              </Link>
              <Link
                href="/how-it-works"
                className="inline-flex h-10 items-center rounded-lg border border-border px-4 text-[12.5px] font-semibold transition hover:border-primary/40 hover:text-primary"
              >
                How payouts work
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
