import Link from "next/link";
import { ArrowRight, BadgeCheck, Gauge, Handshake, MapPin, ShieldCheck, Sparkles, Users } from "lucide-react";
import AmbientBackdrop from "@/components/layout/AmbientBackdrop";

export const metadata = {
  title: "About",
  description:
    "RentForge is an equipment rental marketplace built for contractors, creators, farmers and event teams. Verified owners, clear terms and secure payments.",
};

const VALUES = [
  {
    icon: ShieldCheck,
    title: "Verification before visibility",
    description:
      "Every listing is reviewed by an admin. Owners verify their identity, and unapproved equipment never reaches the public catalogue.",
  },
  {
    icon: Handshake,
    title: "Both sides protected",
    description:
      "Contact details are shared only after a confirmed booking. Paid rentals can be cancelled cleanly, and stock is restored automatically.",
  },
  {
    icon: Gauge,
    title: "Built to be fast",
    description:
      "Search, filter and sort run server-side so the catalogue stays quick even as inventory grows across six categories.",
  },
  {
    icon: Sparkles,
    title: "No dark patterns",
    description:
      "The rate you see is the rate you pay. Stripe handles checkout, and there are no hidden service fees at the end of the flow.",
  },
];

const STATS = [
  { value: "6", label: "Equipment categories" },
  { value: "24h", label: "Average owner response" },
  { value: "100%", label: "Admin-reviewed listings" },
  { value: "0", label: "Hidden checkout fees" },
];

export default function AboutPage() {
  return (
    <>
      <AmbientBackdrop />
      <section className="relative overflow-hidden border-b border-border">
        <div className="container-x py-14 sm:py-20">
          <div className="grid gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:items-end">
            <div>
              <p className="eyebrow">
                <span className="h-px w-6 bg-primary/70" />
                About RentForge
              </p>
              <h1 className="display mt-4 max-w-2xl text-4xl leading-[1.03] sm:text-5xl">
                Serious equipment should be{" "}
                <span className="text-primary">shared, not hoarded.</span>
              </h1>
              <p className="mt-5 max-w-xl text-[14px] leading-7 text-muted-foreground">
                Most gear sits idle for most of the year. RentForge connects the
                people who need it with the people who own it — with verified
                listings, transparent rates and a checkout that both sides can trust.
              </p>
              <div className="mt-7 flex flex-wrap gap-2">
                <Link
                  href="/all-equipment"
                  className="inline-flex h-10 items-center gap-1.5 rounded-lg bg-primary px-4 text-[12.5px] font-semibold text-primary-foreground transition hover:bg-primary/90"
                >
                  Browse equipment <ArrowRight className="size-3.5" />
                </Link>
                <Link
                  href="/how-it-works"
                  className="inline-flex h-10 items-center rounded-lg border border-border bg-card px-4 text-[12.5px] font-semibold transition hover:border-primary/40 hover:text-primary"
                >
                  See how it works
                </Link>
              </div>
            </div>

            <div className="rounded-xl border border-border bg-card p-6">
              <p className="font-mono text-[9px] uppercase tracking-[0.2em] text-muted-foreground">
                The short version
              </p>
              <p className="mt-3 font-heading text-lg font-medium leading-7">
                &ldquo;Rent the tool you need for the job you have — then hand it
                back when the job is done.&rdquo;
              </p>
              <div className="mt-5 flex items-center gap-2 border-t border-border pt-4 text-[11px] text-muted-foreground">
                <MapPin className="size-3.5 text-primary" />
                Built in Dhaka, Bangladesh · Serving crews everywhere
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="border-b border-border bg-card/60">
        <div className="container-x grid grid-cols-2 gap-px overflow-hidden py-0 lg:grid-cols-4">
          {STATS.map((stat) => (
            <div key={stat.label} className="py-8 lg:py-10">
              <p className="font-heading text-3xl font-semibold tracking-[-0.04em]">{stat.value}</p>
              <p className="mt-1 font-mono text-[9px] uppercase tracking-[0.16em] text-muted-foreground">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </section>

      <section className="container-x py-16 lg:py-20">
        <div className="grid gap-12 lg:grid-cols-[0.75fr_1.25fr] lg:gap-16">
          <div>
            <p className="eyebrow">
              <span className="h-px w-6 bg-primary/70" />
              Why we built it
            </p>
            <h2 className="display mt-4 text-3xl leading-[1.08] sm:text-4xl">
              Renting should feel as reliable as buying.
            </h2>
            <p className="mt-4 text-[13px] leading-7 text-muted-foreground">
              Ordering equipment used to mean phone calls, screenshots and
              guesswork. We wanted one place where the gear, the owner, the dates
              and the payment all live together — and where the record doesn&apos;t
              disappear after the handover.
            </p>
            <div className="mt-6 flex items-start gap-2.5 rounded-lg border border-dashed border-border p-4">
              <Users className="mt-0.5 size-4 shrink-0 text-primary" />
              <p className="text-[11.5px] leading-5 text-muted-foreground">
                Built for contractors, photographers, farmers, production teams and
                anyone who would rather rent the right tool than buy the wrong one.
              </p>
            </div>
          </div>

          <div className="grid gap-px overflow-hidden rounded-xl border border-border bg-border sm:grid-cols-2">
            {VALUES.map((value) => (
              <div key={value.title} className="bg-card p-6">
                <span className="grid size-10 place-items-center rounded-lg border border-border bg-secondary text-primary">
                  <value.icon className="size-4.5" />
                </span>
                <h3 className="mt-4 font-heading text-[15px] font-semibold">{value.title}</h3>
                <p className="mt-1.5 text-[12px] leading-5 text-muted-foreground">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-border bg-ink py-16 text-white lg:py-20">
        <div className="container-x grid gap-8 lg:grid-cols-[1fr_auto] lg:items-center">
          <div>
            <p className="font-mono text-[9px] uppercase tracking-[0.22em] text-primary">
              <BadgeCheck className="mr-1 inline size-3" /> The promise
            </p>
            <h2 className="display mt-3 max-w-2xl text-3xl leading-[1.08] sm:text-4xl">
              If a rental doesn&apos;t match the listing, we step in.
            </h2>
            <p className="mt-3 max-w-xl text-[12.5px] leading-6 text-white/50">
              Report a mismatch within two hours of handover. We&apos;ll work with
              both sides to make it right — and repeated problems remove listings
              from the marketplace.
            </p>
          </div>
          <Link
            href="/contact"
            className="inline-flex h-10 items-center gap-1.5 rounded-lg bg-primary px-4 text-[12.5px] font-semibold text-primary-foreground transition hover:bg-primary/90"
          >
            Talk to the team <ArrowRight className="size-3.5" />
          </Link>
        </div>
      </section>
    </>
  );
}
