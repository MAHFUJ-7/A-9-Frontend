import { cn } from "cn";

export default function SectionHeading({
  eyebrow,
  title,
  description,
  action,
  align = "left",
  light = false,
  className,
}) {
  return (
    <div
      className={cn(
        "flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between",
        align === "center" && "items-center text-center sm:flex-col sm:items-center",
        className,
      )}
    >
      <div className={cn("max-w-2xl", align === "center" && "mx-auto")}>
        {eyebrow && (
          <p className={cn("eyebrow", light && "text-primary")}>
            <span className={cn("h-px w-6", light ? "bg-primary" : "bg-primary/70")} />
            {eyebrow}
          </p>
        )}
        <h2
          className={cn(
            "display mt-3 text-3xl leading-[1.08] sm:text-[2.6rem]",
            light ? "text-white" : "text-foreground",
          )}
        >
          {title}
        </h2>
        {description && (
          <p
            className={cn(
              "mt-3 text-[14.5px] leading-6",
              light ? "text-white/55" : "text-muted-foreground",
            )}
          >
            {description}
          </p>
        )}
      </div>
      {action && <div className="shrink-0">{action}</div>}
    </div>
  );
}
