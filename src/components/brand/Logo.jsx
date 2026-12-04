import Link from "next/link";
import { cn } from "cn";

export default function Logo({ href = "/", dark = false, compact = false, className }) {
  return (
    <Link href={href} className={cn("group inline-flex items-center gap-2.5", className)} aria-label="RentForge home">
      <span className="relative grid size-9 shrink-0 place-items-center overflow-hidden rounded-[7px] bg-primary text-primary-foreground shadow-[0_1px_0_rgba(255,255,255,0.25)_inset] transition-transform duration-300 group-hover:-rotate-3">
        <svg viewBox="0 0 24 24" className="size-[19px]" fill="none" aria-hidden="true">
          <path d="M5 20V5.5A1.5 1.5 0 0 1 6.5 4h6.2a5.3 5.3 0 0 1 1.4 10.4L19 20h-4.5l-4.2-5.2H9V20H5Z" fill="currentColor" />
          <path d="M9 8h3.4a1.7 1.7 0 0 1 0 3.4H9V8Z" fill="var(--primary)" />
        </svg>
        <span className="absolute -right-2 -top-2 size-4 rounded-full bg-white/25 blur-[4px]" />
      </span>
      {!compact && (
        <span className="flex flex-col leading-none">
          <span
            className={cn(
              "font-heading text-[17px] font-bold tracking-[-0.03em]",
              dark ? "text-white" : "text-foreground",
            )}
          >
            Rent<span className="text-primary">Forge</span>
          </span>
          <span
            className={cn(
              "mt-1 font-mono text-[8.5px] uppercase tracking-[0.26em]",
              dark ? "text-white/55" : "text-muted-foreground",
            )}
          >
            Equipment marketplace
          </span>
        </span>
      )}
    </Link>
  );
}
