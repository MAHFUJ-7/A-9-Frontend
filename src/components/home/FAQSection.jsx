import Link from "next/link";
import { Minus, Plus } from "lucide-react";
import SectionHeading from "@/components/ui-bits/SectionHeading";

const QUESTIONS = [
  {
    question: "How does the rental period work?",
    answer:
      "Owners set a daily, weekly or monthly rate. Choose your start and end dates and RentForge calculates the number of rental units automatically. A two-day booking is charged as two daily units.",
  },
  {
    question: "What happens after I pay?",
    answer:
      "Stripe confirms the payment, the booking becomes confirmed, and the owner sees your contact details and delivery address in their dashboard. You'll find the same booking under My Rentals.",
  },
  {
    question: "Can I cancel a booking?",
    answer:
      "You can cancel any booking that is still pending. Once an owner confirms and the rental is underway, contact support so we can help coordinate with the owner.",
  },
  {
    question: "How do I know the equipment is real?",
    answer:
      "Every listing is reviewed by an admin before it appears in the catalogue. Owners also verify their identity, and renters can leave feedback after a completed rental.",
  },
  {
    question: "Is my payment information safe?",
    answer:
      "Yes. Checkout is handled by Stripe Checkout. RentForge never sees or stores your card number, and payments are only recorded after Stripe confirms the charge.",
  },
];

export default function FAQSection() {
  return (
    <section className="border-t border-border bg-card/40">
      <div className="container-x grid gap-10 py-16 lg:grid-cols-[0.75fr_1.25fr] lg:gap-16 lg:py-20">
        <div>
          <SectionHeading
            eyebrow="FAQ"
            title="Questions, answered."
            description="The practical details about booking, payments and handover."
          />
          <div className="mt-6 rounded-xl border border-dashed border-border p-5">
            <p className="font-mono text-[9px] uppercase tracking-[0.18em] text-muted-foreground">
              Still unsure?
            </p>
            <p className="mt-2 text-[12.5px] leading-5 text-muted-foreground">
              Email us at{" "}
              <a href="mailto:hello@rentforge.io" className="font-semibold text-primary hover:underline">
                hello@rentforge.io
              </a>{" "}
              and we&apos;ll answer within one business day.
            </p>
            <Link
              href="/contact"
              className="mt-3 inline-flex text-[11.5px] font-semibold text-primary hover:underline"
            >
              Contact the team →
            </Link>
          </div>
        </div>

        <div className="divide-y divide-border border-y border-border">
          {QUESTIONS.map((item, index) => (
            <details key={item.question} className="group py-1" open={index === 0}>
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-4 [&::-webkit-details-marker]:hidden">
                <span className="flex items-start gap-3">
                  <span className="mt-0.5 font-mono text-[9px] tracking-[0.14em] text-muted-foreground/60">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span className="font-heading text-[14px] font-medium">{item.question}</span>
                </span>
                <span className="grid size-6 shrink-0 place-items-center rounded-full border border-border text-muted-foreground transition group-open:border-primary/40 group-open:text-primary">
                  <Plus className="size-3 group-open:hidden" />
                  <Minus className="hidden size-3 group-open:block" />
                </span>
              </summary>
              <p className="pb-5 pl-8 pr-8 text-[12.5px] leading-6 text-muted-foreground">{item.answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
