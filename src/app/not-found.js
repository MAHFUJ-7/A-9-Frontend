import Link from "next/link";
import { ArrowRight, Compass, Home, LifeBuoy } from "lucide-react";

export const metadata = {
  title: "Page not found",
};

export default function NotFound() {
  return (
    <div className="container-x flex min-h-[60vh] items-center justify-center py-16">
      <div className="mx-auto max-w-lg text-center">
        <p className="font-mono text-[10px] uppercase tracking-[0.28em] text-primary">
          Error 404
        </p>
        <p className="display mt-3 text-7xl leading-none text-foreground/10 sm:text-8xl">404</p>
        <h1 className="display -mt-2 text-3xl leading-tight">This route is off the map.</h1>
        <p className="mx-auto mt-3 max-w-md text-[13px] leading-6 text-muted-foreground">
          The page may have moved, been removed, or the link might be missing a
          character. The catalogue is still right where you left it.
        </p>
        <div className="mt-7 flex flex-wrap justify-center gap-2">
          <Link
            href="/"
            className="inline-flex h-10 items-center gap-1.5 rounded-lg bg-primary px-4 text-[12.5px] font-semibold text-primary-foreground transition hover:bg-primary/90"
          >
            <Home className="size-3.5" /> Back home
          </Link>
          <Link
            href="/all-equipment"
            className="inline-flex h-10 items-center gap-1.5 rounded-lg border border-border px-4 text-[12.5px] font-semibold transition hover:border-primary/40 hover:text-primary"
          >
            <Compass className="size-3.5" /> Browse equipment
          </Link>
          <Link
            href="/contact"
            className="inline-flex h-10 items-center gap-1.5 rounded-lg border border-border px-4 text-[12.5px] font-semibold transition hover:border-primary/40 hover:text-primary"
          >
            <LifeBuoy className="size-3.5" /> Get help
          </Link>
        </div>
        <p className="mt-8 font-mono text-[9px] uppercase tracking-[0.18em] text-muted-foreground">
          RentForge · Rent less. Do more.
        </p>
        <Link
          href="/all-equipment"
          className="mt-2 inline-flex items-center gap-1 text-[11px] font-medium text-primary hover:underline"
        >
          Or search the full catalogue <ArrowRight className="size-3" />
        </Link>
      </div>
    </div>
  );
}
