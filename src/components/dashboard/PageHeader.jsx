export default function PageHeader({ eyebrow = "Dashboard", title, description, actions }) {
  return (
    <div className="flex flex-col gap-4 border-b border-border pb-6 sm:flex-row sm:items-end sm:justify-between">
      <div>
        <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-primary">{eyebrow}</p>
        <h1 className="display mt-2 text-[1.9rem] leading-none sm:text-[2.2rem]">{title}</h1>
        {description && (
          <p className="mt-2 max-w-xl text-[13px] leading-5 text-muted-foreground">{description}</p>
        )}
      </div>
      {actions && <div className="flex flex-wrap items-center gap-2">{actions}</div>}
    </div>
  );
}
