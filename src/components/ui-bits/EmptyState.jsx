import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { cn } from "cn";

export default function EmptyState({
  icon: Icon,
  title,
  description,
  action,
  compact = false,
  className,
}) {
  return (
    <div
      className={cn(
        "flex flex-col items-center justify-center rounded-xl border border-dashed border-border bg-card/60 text-center",
        compact ? "px-6 py-10" : "px-6 py-16",
        className,
      )}
    >
      {Icon && (
        <span className="grid size-12 place-items-center rounded-xl border border-border bg-secondary text-primary">
          <Icon className="size-5" />
        </span>
      )}
      <h3 className="mt-4 font-heading text-base font-semibold">{title}</h3>
      {description && (
        <p className="mt-1.5 max-w-sm text-[13px] leading-5 text-muted-foreground">{description}</p>
      )}
      {action && <div className="mt-5">{action}</div>}
    </div>
  );
}

export function EmptyStateLink({ href, children }) {
  return (
    <Link
      href={href}
      className="inline-flex h-9 items-center gap-1.5 rounded-lg bg-primary px-4 text-[12.5px] font-semibold text-primary-foreground transition hover:bg-primary/90"
    >
      {children}
      <ArrowUpRight className="size-3.5" />
    </Link>
  );
}
