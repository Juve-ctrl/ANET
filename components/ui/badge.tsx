import type { ReactNode } from "react";

import type { PermissionKey, RoleKey } from "@/types";
import { cn } from "@/utils";

export type BadgeTone =
  | "normal"
  | "success"
  | "warning"
  | "critical"
  | "emergency"
  | "information"
  | "pending"
  | "completed"
  | "cancelled"
  | "transferred"
  | "discharged"
  | "admitted";

const toneClasses: Record<BadgeTone, string> = {
  normal: "bg-teal-50 text-teal-700 ring-teal-200 dark:bg-teal-950 dark:text-teal-200 dark:ring-teal-900",
  success: "bg-green-50 text-green-700 ring-green-200 dark:bg-green-950 dark:text-green-200 dark:ring-green-900",
  warning: "bg-amber-50 text-amber-700 ring-amber-200 dark:bg-amber-950 dark:text-amber-200 dark:ring-amber-900",
  critical: "bg-red-50 text-red-700 ring-red-200 dark:bg-red-950 dark:text-red-200 dark:ring-red-900",
  emergency: "bg-red-600 text-white ring-red-700",
  information: "bg-blue-50 text-blue-700 ring-blue-200 dark:bg-blue-950 dark:text-blue-200 dark:ring-blue-900",
  pending: "bg-purple-50 text-purple-700 ring-purple-200 dark:bg-purple-950 dark:text-purple-200 dark:ring-purple-900",
  completed: "bg-emerald-50 text-emerald-700 ring-emerald-200 dark:bg-emerald-950 dark:text-emerald-200 dark:ring-emerald-900",
  cancelled: "bg-slate-100 text-slate-700 ring-slate-200 dark:bg-slate-900 dark:text-slate-200 dark:ring-slate-800",
  transferred: "bg-sky-50 text-sky-700 ring-sky-200 dark:bg-sky-950 dark:text-sky-200 dark:ring-sky-900",
  discharged: "bg-emerald-50 text-emerald-700 ring-emerald-200 dark:bg-emerald-950 dark:text-emerald-200 dark:ring-emerald-900",
  admitted: "bg-indigo-50 text-indigo-700 ring-indigo-200 dark:bg-indigo-950 dark:text-indigo-200 dark:ring-indigo-900",
};

export function Badge({ children, tone = "normal", className }: { children: ReactNode; tone?: BadgeTone; className?: string }) {
  return <span className={cn("inline-flex items-center rounded-full px-2.5 py-1 text-xs font-semibold ring-1 ring-inset", toneClasses[tone], className)}>{children}</span>;
}

export function StatusBadge({ status }: { status: BadgeTone }) {
  return <Badge tone={status}>{status}</Badge>;
}

export function PriorityBadge({ priority }: { priority: "low" | "medium" | "high" | "emergency" }) {
  const tone = priority === "emergency" ? "emergency" : priority === "high" ? "critical" : priority === "medium" ? "warning" : "information";
  return <Badge tone={tone}>{priority}</Badge>;
}

export function RoleBadge({ role }: { role: RoleKey }) {
  return <Badge tone="information">{role.replaceAll("_", " ")}</Badge>;
}

export function DepartmentBadge({ code, name }: { code: string; name?: string }) {
  return <Badge tone="pending">{name ? `${code} · ${name}` : code}</Badge>;
}

export function UnitBadge({ code, name }: { code: string; name?: string }) {
  return <Badge tone="transferred">{name ? `${code} · ${name}` : code}</Badge>;
}

export function PermissionBadge({ permission }: { permission: PermissionKey }) {
  return <Badge tone="cancelled">{permission}</Badge>;
}
