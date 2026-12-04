import Link from "next/link";
import { ArrowRight, Clock3, LifeBuoy, ShieldCheck, Wrench } from "lucide-react";
import AmbientBackdrop from "@/components/layout/AmbientBackdrop";
import ContactForm from "@/components/contact/ContactForm";

export const metadata = {
  title: "Contact",
  description:
    "Get help with a booking, listing approval, payment or your RentForge account. Email hello@rentforge.io or send a message.",
};

const CHANNELS = [
  {
    icon: LifeBuoy,
    title: "Booking support",
    description: "Dates, handover details, cancellations and owner coordination.",
    detail: "bookings@rentforge.io",
  },
  {
    icon: ShieldCheck,
    title: "Payments & refunds",
    description: "Stripe receipts, failed checkouts and payment reconciliation.",
    detail: "payments@rentforge.io",
  },
  {
    icon: Wrench,
    title: "Owners & listings",
    description: "Approval questions, listing edits and dashboard access.",
    detail: "owners@rentforge.io",
  },
];

export default function ContactPage() {
  return (
    <>
      <AmbientBackdrop />
      <section className="relative overflow-hidden border-b border-border">
        <div className="container-x py-14 sm:py-18">
          <p className="eyebrow">
            <span className="h-px w-6 bg-primary/70" />
            Contact
          </p>
          <h1 className="display mt-4 max-w-2xl text-4xl leading-[1.03] sm:text-5xl">
            Real people, ready to <span className="text-primary">help.</span>
          </h1>
          <p className="mt-5 max-w-xl text-[14px] leading-7 text-muted-foreground">
            Whether a booking needs a nudge or a listing needs a second look,
            we&apos;re one message away. Include the booking or equipment ID and
            we&apos;ll get straight to it.
          </p>
          <div className="mt-6 flex flex-wrap items-center gap-4 text-[11.5px] text-muted-foreground">
            <span className="flex items-center gap-1.5">
              <Clock3 className="size-3.5 text-primary" /> Sun–Thu · 9am–6pm BST
            </span>
            <span className="hidden h-3 w-px bg-border sm:block" />
            <a href="mailto:hello@rentforge.io" className="font-medium text-foreground hover:text-primary">
              hello@rentforge.io
            </a>
          </div>
        </div>
      </section>

      <section className="container-x py-12 lg:py-16">
        <div className="grid gap-6 lg:grid-cols-[1.25fr_0.75fr]">
          <ContactForm />

          <div className="space-y-4">
            {CHANNELS.map((channel) => (
              <div key={channel.title} className="rounded-xl border border-border bg-card p-5">
                <div className="flex items-start gap-3">
                  <span className="grid size-9 shrink-0 place-items-center rounded-lg bg-primary/12 text-primary">
                    <channel.icon className="size-4" />
                  </span>
                  <div className="min-w-0">
                    <h2 className="font-heading text-[14px] font-semibold">{channel.title}</h2>
                    <p className="mt-1 text-[11px] leading-5 text-muted-foreground">{channel.description}</p>
                    <a
                      href={`mailto:${channel.detail}`}
                      className="mt-2 inline-flex items-center gap-1 text-[11px] font-semibold text-primary hover:underline"
                    >
                      {channel.detail} <ArrowRight className="size-3" />
                    </a>
                  </div>
                </div>
              </div>
            ))}

            <div className="rounded-xl border border-border bg-ink p-5 text-white">
              <p className="font-mono text-[9px] uppercase tracking-[0.18em] text-primary">
                Before you write
              </p>
              <p className="mt-2 text-[11.5px] leading-5 text-white/55">
                Many answers live in your dashboard. Check{" "}
                <Link href="/dashboard/my-rentals" className="font-semibold text-white hover:text-primary">
                  My Rentals
                </Link>{" "}
                for payment status, or{" "}
                <Link href="/all-equipment" className="font-semibold text-white hover:text-primary">
                  the catalogue
                </Link>{" "}
                for availability.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
