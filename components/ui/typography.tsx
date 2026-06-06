import type { HTMLAttributes, ReactNode } from "react";

import { cn } from "@/utils";

type TypographyProps = HTMLAttributes<HTMLElement> & {
  children: ReactNode;
};

export function PageTitle({ children, className, ...props }: TypographyProps) {
  return (
    <h1 className={cn("text-heading-lg font-semibold tracking-tight text-slate-950 dark:text-white", className)} {...props}>
      {children}
    </h1>
  );
}

export function SectionTitle({ children, className, ...props }: TypographyProps) {
  return (
    <h2 className={cn("text-heading-md font-semibold text-slate-900 dark:text-slate-50", className)} {...props}>
      {children}
    </h2>
  );
}

export function CardTitle({ children, className, ...props }: TypographyProps) {
  return (
    <h3 className={cn("text-base font-semibold text-slate-950 dark:text-white", className)} {...props}>
      {children}
    </h3>
  );
}

export function WidgetTitle({ children, className, ...props }: TypographyProps) {
  return (
    <h3 className={cn("text-sm font-semibold uppercase tracking-[0.16em] text-slate-600 dark:text-slate-300", className)} {...props}>
      {children}
    </h3>
  );
}

export function TableTitle({ children, className, ...props }: TypographyProps) {
  return (
    <h3 className={cn("text-sm font-semibold text-slate-900 dark:text-white", className)} {...props}>
      {children}
    </h3>
  );
}

export function BodyText({ children, className, ...props }: TypographyProps) {
  return (
    <p className={cn("text-body-md text-slate-600 dark:text-slate-300", className)} {...props}>
      {children}
    </p>
  );
}

export function CaptionText({ children, className, ...props }: TypographyProps) {
  return (
    <p className={cn("text-caption font-medium uppercase text-slate-500 dark:text-slate-400", className)} {...props}>
      {children}
    </p>
  );
}

export function MetricText({ children, className, ...props }: TypographyProps) {
  return (
    <p className={cn("font-mono text-3xl font-semibold tabular-nums text-slate-950 dark:text-white", className)} {...props}>
      {children}
    </p>
  );
}

export function AlertText({ children, className, ...props }: TypographyProps) {
  return (
    <p className={cn("text-sm font-medium leading-6 text-slate-800 dark:text-slate-100", className)} {...props}>
      {children}
    </p>
  );
}
