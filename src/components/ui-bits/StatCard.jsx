import { cn } from "cn";

export default function StatCard({ label, value, hint, icon: Icon, tone = "default", className }) {
  return (
    <div
      className={cn(
        "relative overflow-hidden rounded-xl border border-border bg-card p-5",
        tone === "dark" && "border-white/10 bg-ink text-white",
        className,
      )}
    >
      <div className="flex items-start justify-between gap-3">
        <p
          className={cn(
            "font-mono text-[10px] uppercase tracking-[0.18em]",
            tone === "dark" ? "text-white/45" : "text-muted-foreground",
          )}
        >
          {label}
        </p>
        {Icon && (
          <span
            className={cn(
              "grid size-8 place-items-center rounded-lg border",
              tone === "dark"
                ? "border-white/10 bg-white/5 text-primary"
                : "border-border bg-secondary text-primary",
            )}
          >
            <Icon className="size-3.5" />
          </span>
        )}
      </div>
      <p className={cn("stat-value mt-4", tone === "dark" && "text-white")}>{value}</p>
      {hint && (
        <p
          className={cn(
            "mt-1 text-[11.5px]",
            tone === "dark" ? "text-white/40" : "text-muted-foreground",
          )}
        >
          {hint}
        </p>
      )}
    </div>
  );
}
