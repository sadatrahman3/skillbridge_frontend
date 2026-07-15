export default function ServiceCardSkeleton() {
  return (
    <div className="card h-full overflow-hidden">
      <div className="aspect-[4/3] w-full animate-pulse bg-slate-200" />
      <div className="p-5">
        <div className="mb-3 flex items-center justify-between">
          <div className="h-4 w-16 animate-pulse rounded bg-slate-200" />
          <div className="h-5 w-14 animate-pulse rounded bg-slate-200" />
        </div>
        <div className="mb-2 h-6 w-3/4 animate-pulse rounded bg-slate-200" />
        <div className="mb-2 h-4 w-full animate-pulse rounded bg-slate-200" />
        <div className="mb-4 h-4 w-2/3 animate-pulse rounded bg-slate-200" />
        <div className="h-10 w-full animate-pulse rounded-lg bg-slate-200" />
      </div>
    </div>
  );
}
