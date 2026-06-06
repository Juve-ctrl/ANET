import type { ReactNode } from "react";

import { cn } from "@/utils";

export function DashboardGrid({ children, className }: { children: ReactNode; className?: string }) {
  return <div className={cn("grid gap-5 md:grid-cols-2 xl:grid-cols-4", className)}>{children}</div>;
}

export function WidgetGrid({ children, className }: { children: ReactNode; className?: string }) {
  return <div className={cn("grid gap-5 lg:grid-cols-2 2xl:grid-cols-3", className)}>{children}</div>;
}

export function ResponsiveGridLayout({ children, min = "18rem", className }: { children: ReactNode; min?: string; className?: string }) {
  return <div className={cn("grid gap-5", className)} style={{ gridTemplateColumns: `repeat(auto-fit, minmax(${min}, 1fr))` }}>{children}</div>;
}

export function WidgetContainer({ children, className, title }: { children: ReactNode; className?: string; title?: string }) {
  return (
    <section className={cn("rounded-panel border border-slate-200 bg-white p-5 shadow-panel dark:border-slate-800 dark:bg-slate-900", className)}>
      {title ? <h3 className="mb-4 text-sm font-semibold text-slate-950 dark:text-white">{title}</h3> : null}
      {children}
    </section>
  );
}
