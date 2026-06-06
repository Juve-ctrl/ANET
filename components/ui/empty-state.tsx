import type { ReactNode } from "react";

import { cn } from "@/utils";

export function EmptyState({ title, description, action, className }: { title: string; description: string; action?: ReactNode; className?: string }) {
  return (
    <section className={cn("rounded-panel border border-dashed border-slate-300 bg-slate-50 p-8 text-center dark:border-slate-700 dark:bg-slate-950", className)}>
      <div className="mx-auto grid size-12 place-items-center rounded-full bg-primary-100 text-primary-700 dark:bg-primary-950 dark:text-primary-200">AN</div>
      <h3 className="mt-4 text-base font-semibold text-slate-950 dark:text-white">{title}</h3>
      <p className="mx-auto mt-2 max-w-md text-sm text-slate-500 dark:text-slate-400">{description}</p>
      {action ? <div className="mt-5">{action}</div> : null}
    </section>
  );
}

export function NoData(props: Partial<Parameters<typeof EmptyState>[0]>) {
  return <EmptyState description="No records are available for the current scope." title="No data" {...props} />;
}

export function NoPatients(props: Partial<Parameters<typeof EmptyState>[0]>) {
  return <EmptyState description="No patients are available in this workspace yet." title="No patients" {...props} />;
}

export function NoResults(props: Partial<Parameters<typeof EmptyState>[0]>) {
  return <EmptyState description="Adjust filters or search terms and try again." title="No results found" {...props} />;
}

export function NoPermissions(props: Partial<Parameters<typeof EmptyState>[0]>) {
  return <EmptyState description="Your current role does not grant access to this resource." title="No permissions" {...props} />;
}

export function NoAssignments(props: Partial<Parameters<typeof EmptyState>[0]>) {
  return <EmptyState description="No hospital, department, or unit assignments are linked to this user." title="No assignments" {...props} />;
}

export function NoDepartments(props: Partial<Parameters<typeof EmptyState>[0]>) {
  return <EmptyState description="No departments are configured for this hospital scope." title="No departments" {...props} />;
}
