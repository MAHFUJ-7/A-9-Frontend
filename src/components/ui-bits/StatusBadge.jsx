import { cn } from "cn";

const STYLES = {
  pending: "bg-amber-500/12 text-amber-700 ring-amber-500/25 dark:text-amber-400",
  approved: "bg-emerald-500/12 text-emerald-700 ring-emerald-500/25 dark:text-emerald-400",
  rejected: "bg-red-500/12 text-red-700 ring-red-500/25 dark:text-red-400",
  confirmed: "bg-sky-500/12 text-sky-700 ring-sky-500/25 dark:text-sky-400",
  completed: "bg-emerald-500/12 text-emerald-700 ring-emerald-500/25 dark:text-emerald-400",
  cancelled: "bg-red-500/12 text-red-700 ring-red-500/25 dark:text-red-400",
  unpaid: "bg-amber-500/12 text-amber-700 ring-amber-500/25 dark:text-amber-400",
  paid: "bg-emerald-500/12 text-emerald-700 ring-emerald-500/25 dark:text-emerald-400",
  refunded: "bg-slate-500/12 text-slate-600 ring-slate-500/25 dark:text-slate-300",
  available: "bg-emerald-500/12 text-emerald-700 ring-emerald-500/25 dark:text-emerald-400",
  unavailable: "bg-slate-500/12 text-slate-600 ring-slate-500/25 dark:text-slate-300",
};

export default function StatusBadge({ status, label, className }) {
  const value = String(status || "").toLowerCase();
  const text = label || (value ? value.charAt(0).toUpperCase() + value.slice(1) : "Unknown");
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 font-mono text-[10px] font-medium uppercase tracking-[0.12em] ring-1 ring-inset",
        STYLES[value] || "bg-secondary text-muted-foreground ring-border",
        className,
      )}
    >
      <span className="size-1 rounded-full bg-current" />
      {text}
    </span>
  );
}
