import Link from "next/link";
import { ArrowRight, CalendarSearch, CreditCard, KeyRound } from "lucide-react";
import SectionHeading from "@/components/ui-bits/SectionHeading";

const STEPS = [
  {
    icon: CalendarSearch,
    title: "Find the right gear",
    description:
      "Filter by category, location, availability and rental type. Compare real specs and owner terms before you commit.",
  },
  {
    icon: CreditCard,
    title: "Book and pay securely",
    description:
      "Pick your dates, quantity and delivery address. Stripe handles the payment and your booking is confirmed instantly.",
  },
  {
    icon: KeyRound,
    title: "Pick up and get to work",
    description:
      "Coordinate the handover with the owner. Your rental, payment and contact details live in one dashboard.",
  },
];

export default function HowItWorks() {
  return (
    <section className="relative overflow-hidden bg-ink py-16 text-white lg:py-20">
      <div className="pointer-events-none absolute inset-0 blueprint-inverse opacity-60" />
      <div className="container-x relative">
        <SectionHeading
          light
          eyebrow="How it works"
          title="From search to site in three steps."
          description="No phone tag, no mystery pricing. Just a clear path from finding the equipment to using it."
          action={
            <Link
              href="/all-equipment"
              className="inline-flex h-10 items-center gap-2 rounded-lg bg-primary px-4 text-[12.5px] font-semibold text-primary-foreground transition hover:bg-primary/90"
            >
              Browse equipment <ArrowRight className="size-3.5" />
            </Link>
          }
        />

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {STEPS.map((step, index) => (
            <div key={step.title} className="relative border-t border-white/12 pt-6">
              <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-primary">
                Step {String(index + 1).padStart(2, "0")}
              </span>
              <step.icon className="mt-5 size-6 text-white/70" />
              <h3 className="mt-4 font-heading text-lg font-semibold">{step.title}</h3>
              <p className="mt-2 text-[12.5px] leading-6 text-white/50">{step.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
