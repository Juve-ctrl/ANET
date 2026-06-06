"use client";

import { useEmergencyStore } from "@/stores";

export function EmergencyAlertArea() {
  const activeAlerts = useEmergencyStore((state) => state.activeAlerts());

  if (activeAlerts.length === 0) {
    return null;
  }

  const [primaryAlert] = activeAlerts;

  return (
    <aside className="animate-emergency-pulse border-b border-status-emergency bg-status-emergency px-6 py-3 text-white shadow-emergency">
      <div className="flex items-center justify-between gap-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.24em]">Emergency alert</p>
          <p className="text-sm font-semibold">{primaryAlert.title}</p>
        </div>
        <p className="max-w-3xl text-sm">{primaryAlert.message}</p>
      </div>
    </aside>
  );
}
