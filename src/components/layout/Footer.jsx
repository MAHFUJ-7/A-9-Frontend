import Link from "next/link";
import { ArrowUpRight, Mail, MapPin, Phone } from "lucide-react";
import { FaFacebookF, FaInstagram, FaLinkedinIn, FaXTwitter } from "react-icons/fa6";
import Logo from "@/components/brand/Logo";

const EXPLORE = [
  { href: "/all-equipment", label: "Browse equipment" },
  { href: "/how-it-works", label: "How it works" },
  { href: "/about", label: "About RentForge" },
  { href: "/contact", label: "Contact us" },
];

const ACCOUNT = [
  { href: "/login", label: "Sign in" },
  { href: "/register", label: "Create account" },
  { href: "/dashboard", label: "Dashboard" },
];

const CATEGORIES = [
  "Construction",
  "Photography",
  "Vehicles",
  "Agriculture",
  "Electronics",
  "Event gear",
];

export default function Footer() {
  return (
    <footer className="mt-auto bg-ink text-white">
      <div className="container-x grid gap-10 py-14 md:grid-cols-2 lg:grid-cols-[1.4fr_0.7fr_0.7fr_0.7fr_1fr]">
        <div className="max-w-xs">
          <Logo dark />
          <p className="mt-5 text-[13px] leading-6 text-white/55">
            RentForge connects people who need serious equipment with owners who
            have it. Verified listings, transparent pricing, secure payments.
          </p>
          <div className="mt-6 flex items-center gap-2">
            {[
              { icon: FaXTwitter, label: "X (Twitter)", href: "https://x.com" },
              { icon: FaInstagram, label: "Instagram", href: "https://instagram.com" },
              { icon: FaFacebookF, label: "Facebook", href: "https://facebook.com" },
              { icon: FaLinkedinIn, label: "LinkedIn", href: "https://linkedin.com" },
            ].map(({ icon: Icon, label, href }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noreferrer"
                aria-label={label}
                className="grid size-8 place-items-center rounded-md border border-white/10 text-white/60 transition hover:border-primary/50 hover:text-primary"
              >
                <Icon className="size-3.5" />
              </a>
            ))}
          </div>
        </div>

        <div>
          <h2 className="font-mono text-[10px] uppercase tracking-[0.24em] text-white/40">Explore</h2>
          <div className="mt-4 flex flex-col gap-2.5">
            {EXPLORE.map((link) => (
              <Link key={link.href} href={link.href} className="text-[13px] text-white/65 transition hover:text-primary">
                {link.label}
              </Link>
            ))}
          </div>
        </div>

        <div>
          <h2 className="font-mono text-[10px] uppercase tracking-[0.24em] text-white/40">Categories</h2>
          <div className="mt-4 flex flex-col gap-2.5">
            {CATEGORIES.map((cat) => (
              <Link
                key={cat}
                href={`/all-equipment?category=${encodeURIComponent(cat === "Construction" ? "Construction Equipment" : cat === "Photography" ? "Photography Equipment" : cat === "Vehicles" ? "Vehicles & Transportation" : cat === "Agriculture" ? "Agriculture Equipment" : cat === "Event gear" ? "Event Equipment" : "Electronics")}`}
                className="text-[13px] text-white/65 transition hover:text-primary"
              >
                {cat}
              </Link>
            ))}
          </div>
        </div>

        <div>
          <h2 className="font-mono text-[10px] uppercase tracking-[0.24em] text-white/40">Account</h2>
          <div className="mt-4 flex flex-col gap-2.5">
            {ACCOUNT.map((link) => (
              <Link key={link.href} href={link.href} className="text-[13px] text-white/65 transition hover:text-primary">
                {link.label}
              </Link>
            ))}
          </div>
        </div>

        <div>
          <h2 className="font-mono text-[10px] uppercase tracking-[0.24em] text-white/40">Get in touch</h2>
          <div className="mt-4 space-y-3 text-[13px] text-white/65">
            <p className="flex items-start gap-2.5">
              <MapPin className="mt-0.5 size-3.5 shrink-0 text-primary" />
              Dhanmondi, Dhaka 1205, Bangladesh
            </p>
            <a href="mailto:hello@rentforge.io" className="flex items-center gap-2.5 transition hover:text-primary">
              <Mail className="size-3.5 shrink-0 text-primary" />
              hello@rentforge.io
            </a>
            <a href="tel:+8801700000000" className="flex items-center gap-2.5 transition hover:text-primary">
              <Phone className="size-3.5 shrink-0 text-primary" />
              +880 1700-000000
            </a>
          </div>
          <Link
            href="/all-equipment"
            className="mt-5 inline-flex h-9 items-center gap-1.5 rounded-md bg-primary px-3.5 text-[12px] font-semibold text-primary-foreground transition hover:bg-primary/90"
          >
            Find equipment <ArrowUpRight className="size-3.5" />
          </Link>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="container-x flex flex-col gap-2 py-5 text-[11.5px] text-white/35 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} RentForge. Built for the people who build things.</p>
          <p className="font-mono uppercase tracking-[0.18em]">Rent less. Do more.</p>
        </div>
      </div>
    </footer>
  );
}
