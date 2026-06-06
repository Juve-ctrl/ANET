import type { ReactNode } from "react";

import { cn } from "@/utils";

type AlertTone = "info" | "success" | "warning" | "critical" | "emergency";

const alertToneClasses: Record<AlertTone, string> = {
  info: "border-blue-200 bg-blue-50 text-blue-900 dark:border-blue-900 dark:bg-blue-950 dark:text-blue-100",
  success: "border-green-200 bg-green-50 text-green-900 dark:border-green-900 dark:bg-green-950 dark:text-green-100",
  warning: "border-amber-200 bg-amber-50 text-amber-900 dark:border-amber-900 dark:bg-amber-950 dark:text-amber-100",
  critical: "border-red-200 bg-red-50 text-red-900 dark:border-red-900 dark:bg-red-950 dark:text-red-100",
  emergency: "animate-emergency-pulse border-red-700 bg-red-600 text-white shadow-emergency",
};

export function Alert({ title, children, tone = "info", className }: { title: string; children: ReactNode; tone?: AlertTone; className?: string }) {
  return (
    <aside className={cn("rounded-panel border p-4", alertToneClasses[tone], className)} role={tone === "emergency" || tone === "critical" ? "alert" : "status"}>
      <p className="text-sm font-semibold">{title}</p>
      <div className="mt-1 text-sm leading-6 opacity-90">{children}</div>
    </aside>
  );
}

export function InfoAlert(props: Omit<Parameters<typeof Alert>[0], "tone">) {
  return <Alert tone="info" {...props} />;
}

export function SuccessAlert(props: Omit<Parameters<typeof Alert>[0], "tone">) {
  return <Alert tone="success" {...props} />;
}

export function WarningAlert(props: Omit<Parameters<typeof Alert>[0], "tone">) {
  return <Alert tone="warning" {...props} />;
}

export function CriticalAlert(props: Omit<Parameters<typeof Alert>[0], "tone">) {
  return <Alert tone="critical" {...props} />;
}

export function EmergencyAlert(props: Omit<Parameters<typeof Alert>[0], "tone">) {
  return <Alert tone="emergency" {...props} />;
}
