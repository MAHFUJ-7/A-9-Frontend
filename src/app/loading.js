export default function RootLoading() {
  return (
    <div className="container-x py-12">
      <div className="mx-auto max-w-3xl space-y-4 text-center">
        <div className="mx-auto h-3 w-32 animate-pulse rounded-full bg-secondary" />
        <div className="mx-auto h-10 w-3/4 animate-pulse rounded-lg bg-secondary" />
        <div className="mx-auto h-3 w-1/2 animate-pulse rounded-full bg-secondary" />
      </div>
      <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {Array.from({ length: 3 }).map((_, index) => (
          <div key={index} className="overflow-hidden rounded-xl border border-border bg-card">
            <div className="aspect-[4/3] animate-pulse bg-secondary" />
            <div className="space-y-3 p-4">
              <div className="h-4 w-2/3 animate-pulse rounded bg-secondary" />
              <div className="h-3 w-full animate-pulse rounded bg-secondary" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
