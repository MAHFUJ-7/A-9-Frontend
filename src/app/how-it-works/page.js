import Link from "next/link";
import {
  ArrowRight,
  BadgeCheck,
  CalendarCheck,
  CreditCard,
  KeyRound,
  ListPlus,
  Search,
  ShieldCheck,
  Wallet,
} from "lucide-react";
import AmbientBackdrop from "@/components/layout/AmbientBackdrop";

export const metadata = {
  title: "How it works",
  description:
    "How renting and listing equipment works on RentForge — from search and booking to secure Stripe checkout, handover and owner payouts.",
};

const RENTER_STEPS = [
  {
    icon: Search,
    title: "Find the right gear",
    description:
      "Browse six categories or search by name, category and location. Filter by rental type and availability, then sort by price.",
    note: "01",
  },
  {
    icon: CalendarCheck,
    title: "Pick your dates",
    description:
      "Choose start and end dates and quantity. The checkout total is calculated from the owner's daily, weekly or monthly rate.",
    note: "02",
  },
  {
    icon: CreditCard,
    title: "Pay through Stripe",
    description:
      "You're redirected to Stripe Checkout. RentForge never sees your card details, and the payment record is written only after Stripe confirms.",
    note: "03",
  },
  {
    icon: KeyRound,
    title: "Coordinate the handover",
    description:
      "Your booking is confirmed automatically. The owner sees your contact and delivery details, and you keep the same record in My Rentals.",
    note: "04",
  },
];

const OWNER_STEPS = [
  {
    icon: ListPlus,
    title: "List your equipment",
    description:
      "Add the brand, model, condition, location, photos and rental terms. Set a daily, weekly or monthly rate.",
    note: "01",
  },
  {
    icon: ShieldCheck,
    title: "Get admin approved",
    description:
      "New listings enter a moderation queue. Once approved, they appear in the public catalogue and can be booked.",
    note: "02",
  },
  {
    icon: BadgeCheck,
    title: "Approve the request",
    description:
      "Review the dates, quantity and renter notes. Confirm the booking or cancel if the equipment isn't available.",
    note: "03",
  },
  {
    icon: Wallet,
    title: "Get paid securely",
    description:
      "Stripe captures payment before the booking is confirmed. Your earnings appear in the owner dashboard and monthly chart.",
    note: "04",
  },
];

function StepGrid({ steps, tone = "light" }) {
  return (
    <div className="grid gap-px overflow-hidden rounded-xl border border-border bg-border md:grid-cols-2">
      {steps.map((step) => (
        <div
          key={step.note}
          className={`relative p-6 ${tone === "dark" ? "bg-ink text-white" : "bg-card"}`}
        >
          <span
            className={`absolute right-5 top-5 font-mono text-[10px] ${
              tone === "dark" ? "text-white/50" : "text-muted-foreground"
            }`}
          >
            {step.note}
          </span>
          <span
            className={`grid size-10 place-items-center rounded-lg border ${
              tone === "dark"
                ? "border-white/10 bg-white/5 text-primary"
                : "border-border bg-secondary text-primary"
            }`}
          >
            <step.icon className="size-4.5" />
          </span>
          <h3 className="mt-4 font-heading text-[15px] font-semibold">{step.title}</h3>
          <p
            className={`mt-1.5 text-[12px] leading-5 ${
              tone === "dark" ? "text-white/50" : "text-muted-foreground"
            }`}
          >
            {step.description}
          </p>
        </div>
      ))}
    </div>
  );
}

export default function HowItWorksPage() {
  return (
    <>
      <AmbientBackdrop />
      <section className="relative overflow-hidden border-b border-border">
        <div className="container-x py-14 sm:py-20">
          <p className="eyebrow">
            <span className="h-px w-6 bg-primary/70" />
            How it works
          </p>
          <h1 className="display mt-4 max-w-3xl text-4xl leading-[1.03] sm:text-5xl">
            A clear path from search to <span className="text-primary">handover.</span>
          </h1>
          <p className="mt-5 max-w-2xl text-[14px] leading-7 text-muted-foreground">
            No phone tag, no mystery pricing and no wondering where your payment
            went. Here is exactly how a rental works for both sides.
          </p>
          <div className="mt-7 flex flex-wrap gap-2">
            <Link
              href="/all-equipment"
              className="inline-flex h-10 items-center gap-1.5 rounded-lg bg-primary px-4 text-[12.5px] font-semibold text-primary-foreground transition hover:bg-primary/90"
            >
              Rent equipment <ArrowRight className="size-3.5" />
            </Link>
            <Link
              href="/register"
              className="inline-flex h-10 items-center rounded-lg border border-border bg-card px-4 text-[12.5px] font-semibold transition hover:border-primary/40 hover:text-primary"
            >
              List your equipment
            </Link>
          </div>
        </div>
      </section>

      <section className="container-x py-14 lg:py-18">
        <div className="grid gap-8 lg:grid-cols-[0.7fr_1.3fr] lg:gap-14">
          <div>
            <p className="font-mono text-[9px] uppercase tracking-[0.2em] text-primary">For renters</p>
            <h2 className="display mt-2 text-3xl leading-[1.08]">Book the gear. Keep the record.</h2>
            <p className="mt-3 text-[12.5px] leading-6 text-muted-foreground">
              Your booking, payment status, delivery address and owner details all
              stay in one dashboard after checkout.
            </p>
            <div className="mt-5 rounded-lg border border-dashed border-border p-4">
              <p className="text-[11px] leading-5 text-muted-foreground">
                <span className="font-semibold text-foreground">Cancellation:</span>{" "}
                you can cancel a pending booking from My Rentals. Once the owner has
                confirmed and the rental is underway, contact support for help.
              </p>
            </div>
          </div>
          <StepGrid steps={RENTER_STEPS} />
        </div>
      </section>

      <section className="border-y border-border bg-ink py-14 text-white lg:py-18">
        <div className="container-x grid gap-8 lg:grid-cols-[0.7fr_1.3fr] lg:gap-14">
          <div>
            <p className="font-mono text-[9px] uppercase tracking-[0.2em] text-primary">For owners</p>
            <h2 className="display mt-2 text-3xl leading-[1.08]">Turn idle gear into income.</h2>
            <p className="mt-3 text-[12.5px] leading-6 text-white/50">
              You keep control of every request. Nothing is rented without your
              approval, and your earnings are tracked automatically after payment.
            </p>
            <div className="mt-5 rounded-lg border border-white/12 p-4">
              <p className="text-[11px] leading-5 text-white/55">
                <span className="font-semibold text-white/80">Payouts:</span> this
                demo records earnings from Stripe-confirmed payments. Production
                payouts would be scheduled after the rental is completed.
              </p>
            </div>
          </div>
          <StepGrid steps={OWNER_STEPS} tone="dark" />
        </div>
      </section>

      <section className="container-x py-14 lg:py-18">
        <div className="grid gap-6 rounded-2xl border border-border bg-card p-6 sm:p-8 lg:grid-cols-[1fr_auto] lg:items-center">
          <div className="grid gap-5 sm:grid-cols-3">
            {[
              {
                icon: ShieldCheck,
                title: "Admin-reviewed",
                text: "Listings are approved before going live.",
              },
              {
                icon: CreditCard,
                title: "Stripe-secured",
                text: "Card details never touch our servers.",
              },
              {
                icon: BadgeCheck,
                title: "Verified owners",
                text: "Identity checks before the first listing.",
              },
            ].map((item) => (
              <div key={item.title} className="flex gap-3">
                <item.icon className="mt-0.5 size-4 shrink-0 text-primary" />
                <div>
                  <p className="text-[12px] font-semibold">{item.title}</p>
                  <p className="mt-0.5 text-[10.5px] leading-4 text-muted-foreground">{item.text}</p>
                </div>
              </div>
            ))}
          </div>
          <Link
            href="/register"
            className="inline-flex h-10 items-center justify-center gap-1.5 rounded-lg bg-primary px-5 text-[12.5px] font-semibold text-primary-foreground transition hover:bg-primary/90"
          >
            Create an account <ArrowRight className="size-3.5" />
          </Link>
        </div>
      </section>
    </>
  );
}
