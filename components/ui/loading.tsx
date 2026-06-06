import { cn } from "@/utils";

export function Spinner({ className }: { className?: string }) {
  return <span className={cn("inline-block size-5 animate-spin rounded-full border-2 border-current border-t-transparent", className)} />;
}

export function Skeleton({ className }: { className?: string }) {
  return <div className={cn("animate-pulse rounded-control bg-slate-200 dark:bg-slate-800", className)} />;
}

export function PageLoader() {
  return (
    <div className="grid min-h-[50vh] place-items-center">
      <div className="flex items-center gap-3 text-primary-700 dark:text-primary-300">
        <Spinner />
        <span className="text-sm font-semibold">Loading ANET workspace...</span>
      </div>
    </div>
  );
}

export function CardLoader() {
  return <Skeleton className="h-40 w-full rounded-panel" />;
}

export function TableLoader({ rows = 5 }: { rows?: number }) {
  return (
    <div className="space-y-3">
      {Array.from({ length: rows }).map((_, index) => (
        <Skeleton key={index} className="h-12 w-full" />
      ))}
    </div>
  );
}

export function WidgetLoader() {
  return <Skeleton className="h-56 w-full rounded-panel" />;
}

export function DashboardLoader() {
  return (
    <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
      <CardLoader />
      <CardLoader />
      <CardLoader />
      <CardLoader />
    </div>
  );
}
