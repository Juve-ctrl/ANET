import type { ReactNode } from "react";

import type { Department, Unit } from "@/types";
import { cn } from "@/utils";

type CardProps = {
  children: ReactNode;
  className?: string;
  title?: string;
  description?: string;
};

export function DashboardCard({ children, className, title, description }: CardProps) {
  return (
    <section className={cn("rounded-panel border border-slate-200 bg-white p-5 shadow-panel dark:border-slate-800 dark:bg-slate-900", className)}>
      {title ? <h3 className="text-base font-semibold text-slate-950 dark:text-white">{title}</h3> : null}
      {description ? <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">{description}</p> : null}
      <div className={cn((title || description) && "mt-4")}>{children}</div>
    </section>
  );
}

export function StatisticCard({ label, value, trend, className }: { label: string; value: string | number; trend?: string; className?: string }) {
  return (
    <DashboardCard className={className}>
      <p className="text-caption font-semibold uppercase text-slate-500 dark:text-slate-400">{label}</p>
      <p className="mt-3 font-mono text-3xl font-semibold tabular-nums text-slate-950 dark:text-white">{value}</p>
      {trend ? <p className="mt-2 text-sm font-medium text-status-success">{trend}</p> : null}
    </DashboardCard>
  );
}

export function MetricCard({ label, value, unit, className }: { label: string; value: string | number; unit?: string; className?: string }) {
  return (
    <DashboardCard className={cn("bg-gradient-to-br from-primary-50 to-white dark:from-primary-950 dark:to-slate-900", className)}>
      <p className="text-sm font-medium text-primary-700 dark:text-primary-300">{label}</p>
      <div className="mt-2 flex items-end gap-2">
        <p className="font-mono text-4xl font-semibold text-slate-950 dark:text-white">{value}</p>
        {unit ? <span className="pb-1 text-sm text-slate-500 dark:text-slate-400">{unit}</span> : null}
      </div>
    </DashboardCard>
  );
}

export function PatientSummaryCard({ patientName, identifier, meta }: { patientName: string; identifier: string; meta: string }) {
  return (
    <DashboardCard title={patientName} description={identifier}>
      <p className="text-sm text-slate-600 dark:text-slate-300">{meta}</p>
    </DashboardCard>
  );
}

export function AlertCard({ title, message, severity = "warning" }: { title: string; message: string; severity?: "info" | "warning" | "critical" | "emergency" }) {
  const tone = severity === "emergency" || severity === "critical" ? "border-red-300 bg-red-50 dark:border-red-900 dark:bg-red-950" : severity === "warning" ? "border-amber-300 bg-amber-50 dark:border-amber-900 dark:bg-amber-950" : "border-blue-300 bg-blue-50 dark:border-blue-900 dark:bg-blue-950";
  return (
    <DashboardCard className={tone} title={title}>
      <p className="text-sm text-slate-700 dark:text-slate-200">{message}</p>
    </DashboardCard>
  );
}

export function DepartmentCard({ department }: { department: Department }) {
  return (
    <DashboardCard title={department.name} description={`${department.code} · ${department.units.length} units`}>
      <p className="text-sm text-slate-600 dark:text-slate-300">{department.description}</p>
    </DashboardCard>
  );
}

export function UnitCard({ unit }: { unit: Unit }) {
  return (
    <DashboardCard title={unit.name} description={`${unit.code} · ${unit.mode}`}>
      <p className="text-sm text-slate-600 dark:text-slate-300">{unit.description}</p>
    </DashboardCard>
  );
}

export function InformationCard(props: CardProps) {
  return <DashboardCard className={cn("border-blue-100 bg-blue-50/70 dark:border-blue-900 dark:bg-blue-950/40", props.className)} {...props} />;
}

export function ActionCard({ action, ...props }: CardProps & { action?: ReactNode }) {
  return (
    <DashboardCard {...props}>
      <div className="flex items-start justify-between gap-4">
        <div className="min-w-0">{props.children}</div>
        {action}
      </div>
    </DashboardCard>
  );
}
