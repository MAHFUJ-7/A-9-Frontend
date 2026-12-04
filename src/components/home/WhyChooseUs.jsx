import { BadgeCheck, CalendarClock, FileCheck2, ShieldCheck, Tag, Wallet } from "lucide-react";
import SectionHeading from "@/components/ui-bits/SectionHeading";

const FEATURES = [
  {
    icon: BadgeCheck,
    title: "Verified owners",
    description: "Owners verify their identity and equipment before their first listing goes live.",
    note: "01",
  },
  {
    icon: FileCheck2,
    title: "Clear rental terms",
    description: "Condition, quantity, pickup location and day rates are documented up front.",
    note: "02",
  },
  {
    icon: CalendarClock,
    title: "Flexible rental periods",
    description: "Rent by the day, week or month — pick the window that matches the job.",
    note: "03",
  },
  {
    icon: Tag,
    title: "Affordable, fair prices",
    description: "Compare transparent rates across owners and filter by the budget you have.",
    note: "04",
  },
  {
    icon: ShieldCheck,
    title: "Protected handover",
    description: "Delivery details and contact info are shared only once a booking is confirmed.",
    note: "05",
  },
  {
    icon: Wallet,
    title: "Secure Stripe checkout",
    description: "Payments are processed by Stripe. No card details ever touch our servers.",
    note: "06",
  },
];

export default function WhyChooseUs() {
  return (
    <section className="border-y border-border bg-card/50">
      <div className="container-x grid gap-10 py-16 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16 lg:py-20">
        <div>
          <SectionHeading
            eyebrow="Why RentForge"
            title="Built for trust, not guesswork."
            description="Renting equipment shouldn't feel like a gamble. Every part of the flow is designed to protect both the renter and the owner."
          />
          <div className="mt-8 rounded-xl border border-border bg-background p-5">
            <p className="font-mono text-[9px] uppercase tracking-[0.18em] text-muted-foreground">
              The RentForge promise
            </p>
            <p className="mt-2 font-heading text-[15px] font-medium leading-6">
              If a listing doesn&apos;t match its description, we&apos;ll help you resolve it
              before the rental is released.
            </p>
            <p className="mt-3 text-[11.5px] text-muted-foreground">
              Real humans, real accountability — hello@rentforge.io
            </p>
          </div>
        </div>

        <div className="grid gap-px overflow-hidden rounded-xl border border-border bg-border sm:grid-cols-2">
          {FEATURES.map((feature) => (
            <div key={feature.title} className="relative bg-card p-6">
              <span className="absolute right-5 top-5 font-mono text-[10px] text-muted-foreground">
                {feature.note}
              </span>
              <span className="grid size-10 place-items-center rounded-lg border border-border bg-secondary text-primary">
                <feature.icon className="size-4.5" />
              </span>
              <h3 className="mt-4 font-heading text-[14.5px] font-semibold">{feature.title}</h3>
              <p className="mt-1.5 text-[12px] leading-5 text-muted-foreground">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
