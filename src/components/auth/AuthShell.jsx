import Link from "next/link";
import { BadgeCheck, ShieldCheck, Sparkles } from "lucide-react";
import AmbientBackdrop from "@/components/layout/AmbientBackdrop";
import Logo from "@/components/brand/Logo";

export default function AuthShell({ children, eyebrow = "Account" }) {
  return (
    <div className="relative container-x py-8 sm:py-12">
      <AmbientBackdrop />
      <div className="mx-auto grid max-w-5xl overflow-hidden rounded-2xl border border-border bg-card shadow-[0_30px_80px_-60px_rgba(30,20,10,0.55)] backdrop-blur-sm lg:grid-cols-[0.95fr_1.05fr]">
        <aside className="relative hidden flex-col justify-between overflow-hidden bg-ink p-8 text-white lg:flex">
          <div className="pointer-events-none absolute -right-16 -top-16 size-52 rounded-full bg-brand/15 blur-3xl" />
          <div className="relative">
            <Logo dark />
            <p className="mt-10 font-mono text-[9px] uppercase tracking-[0.22em] text-brand">{eyebrow}</p>
            <h2 className="display mt-3 text-3xl leading-[1.05] text-white">
              Gear up without buying in.
            </h2>
            <p className="mt-4 text-[12.5px] leading-6 text-white/50">
              One account for renting, listing and managing equipment. Verified
              owners, secure Stripe payments and a dashboard that keeps every rental
              in one place.
            </p>
          </div>

          <div className="relative mt-10 space-y-4">
            {[
              { icon: ShieldCheck, title: "Protected payments", text: "Stripe handles every card. We never store card details." },
              { icon: BadgeCheck, title: "Verified listings", text: "Approved equipment from identity-checked owners." },
              { icon: Sparkles, title: "No hidden fees", text: "Transparent day rates and a clear cancellation window." },
            ].map((item) => (
              <div key={item.title} className="flex gap-3">
                <span className="mt-0.5 grid size-8 shrink-0 place-items-center rounded-lg border border-brand/30 bg-brand/10 text-brand">
                  <item.icon className="size-4" />
                </span>
                <div>
                  <p className="text-[12px] font-semibold">{item.title}</p>
                  <p className="mt-0.5 text-[10.5px] leading-4 text-white/50">{item.text}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="relative mt-10 border-t border-white/10 pt-5">
            <p className="text-[11px] italic leading-5 text-white/50">
              &ldquo;We rented a full camera kit for a three-day shoot. Booked it in
              four minutes, picked it up the next morning.&rdquo;
            </p>
            <p className="mt-2 font-mono text-[8.5px] uppercase tracking-[0.16em] text-white/50">
              Ayesha R. · Event planner
            </p>
          </div>
        </aside>

        <div className="p-6 sm:p-9 lg:p-10">
          <div className="mb-6 flex items-center justify-between gap-3 lg:hidden">
            <Logo />
            <Link
              href="/"
              className="font-mono text-[9px] uppercase tracking-[0.16em] text-muted-foreground hover:text-primary"
            >
              Home
            </Link>
          </div>
          {children}
        </div>
      </div>
    </div>
  );
}
