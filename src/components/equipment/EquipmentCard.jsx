import Link from "next/link";
import { ArrowUpRight, ImageOff, MapPin } from "lucide-react";
import { categoryShortName } from "@/lib/categories";
import { formatCurrency, rentalUnitLabel } from "@/lib/format";
import { sizedImage } from "@/lib/image";
import StatusBadge from "@/components/ui-bits/StatusBadge";

export default function EquipmentCard({ item, href, footer }) {
  const available = Number(item.quantity) > 0;
  const target = href || `/equipment/${item.id}`;

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-xl border border-border bg-card transition duration-300 hover:border-primary/35 hover:shadow-[0_18px_40px_-30px_rgba(30,25,20,0.4)]">
      <Link href={target} className="relative block aspect-[4/3] overflow-hidden bg-secondary">
        {item.image ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={sizedImage(item.image, 640)}
            alt={item.name}
            loading="lazy"
            decoding="async"
            className="size-full object-cover transition duration-500 group-hover:scale-[1.04]"
          />
        ) : (
          <span className="grid size-full place-items-center text-muted-foreground">
            <ImageOff className="size-8" />
          </span>
        )}
        <div className="absolute inset-x-3 top-3 flex items-start justify-between gap-2">
          <span className="rounded-md bg-ink/85 px-2 py-1 font-mono text-[9px] uppercase tracking-[0.14em] text-white backdrop-blur">
            {categoryShortName(item.category)}
          </span>
          <StatusBadge status={available ? "available" : "unavailable"} label={available ? "Available" : "Booked out"} />
        </div>
        <span className="absolute bottom-3 left-3 rounded-md bg-brand px-2 py-1 font-mono text-[10px] font-bold text-brand-foreground">
          {formatCurrency(item.price)}
          <span className="opacity-60"> / {rentalUnitLabel(item.rentalType)}</span>
        </span>
      </Link>

      <div className="flex flex-1 flex-col p-4">
        <div className="flex items-start justify-between gap-3">
          <h3 className="line-clamp-1 font-heading text-[15.5px] font-semibold tracking-[-0.015em]">
            <Link href={target} className="transition hover:text-primary">
              {item.name}
            </Link>
          </h3>
        </div>
        <p className="mt-1.5 flex items-center gap-1 text-[11.5px] text-muted-foreground">
          <MapPin className="size-3" /> {item.location}
        </p>
        <p className="mt-2 line-clamp-2 text-[12.5px] leading-5 text-muted-foreground">
          {item.description}
        </p>

        <div className="mt-auto flex items-center justify-between gap-3 border-t border-border/80 pt-3.5">
          <span className="font-mono text-[9.5px] uppercase tracking-[0.14em] text-muted-foreground">
            {item.condition} · qty {item.quantity}
          </span>
          <Link
            href={target}
            className="inline-flex items-center gap-1 text-[11.5px] font-semibold text-foreground transition group-hover:text-primary"
          >
            View details <ArrowUpRight className="size-3.5" />
          </Link>
        </div>
        {footer}
      </div>
    </article>
  );
}

export function EquipmentCardSkeleton() {
  return (
    <div className="overflow-hidden rounded-xl border border-border bg-card">
      <div className="aspect-[4/3] animate-pulse bg-secondary" />
      <div className="space-y-3 p-4">
        <div className="h-4 w-3/4 animate-pulse rounded bg-secondary" />
        <div className="h-3 w-1/2 animate-pulse rounded bg-secondary" />
        <div className="h-3 w-full animate-pulse rounded bg-secondary" />
        <div className="h-8 w-full animate-pulse rounded bg-secondary" />
      </div>
    </div>
  );
}
