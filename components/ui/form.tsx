import type { FormHTMLAttributes, ReactNode } from "react";

import { cn } from "@/utils";

export function FormWrapper({ children, className, ...props }: FormHTMLAttributes<HTMLFormElement>) {
  return (
    <form className={cn("space-y-8", className)} {...props}>
      {children}
    </form>
  );
}

export function FormSection({ children, className, title, description }: { children: ReactNode; className?: string; title?: string; description?: string }) {
  return (
    <section className={cn("rounded-panel border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900", className)}>
      {title ? <h2 className="text-lg font-semibold text-slate-950 dark:text-white">{title}</h2> : null}
      {description ? <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">{description}</p> : null}
      <div className="mt-5 space-y-5">{children}</div>
    </section>
  );
}

export function FormGrid({ children, className }: { children: ReactNode; className?: string }) {
  return <div className={cn("grid gap-5 md:grid-cols-2 xl:grid-cols-3", className)}>{children}</div>;
}

export function FormActions({ children, className }: { children: ReactNode; className?: string }) {
  return <div className={cn("flex flex-col-reverse gap-3 border-t border-slate-200 pt-5 sm:flex-row sm:justify-end dark:border-slate-800", className)}>{children}</div>;
}

export function FormError({ children }: { children: ReactNode }) {
  return <div className="rounded-control border border-red-200 bg-red-50 px-4 py-3 text-sm font-medium text-red-700 dark:border-red-900 dark:bg-red-950 dark:text-red-200">{children}</div>;
}

export function FormSuccess({ children }: { children: ReactNode }) {
  return <div className="rounded-control border border-green-200 bg-green-50 px-4 py-3 text-sm font-medium text-green-700 dark:border-green-900 dark:bg-green-950 dark:text-green-200">{children}</div>;
}

export function ValidationMessage({ children, tone = "error" }: { children: ReactNode; tone?: "error" | "success" | "info" }) {
  const toneClass = tone === "success" ? "text-status-success" : tone === "info" ? "text-status-info" : "text-status-critical";
  return <p className={cn("text-sm font-medium", toneClass)}>{children}</p>;
}
