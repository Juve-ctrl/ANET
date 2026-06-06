import type { ReactNode } from "react";

import {
  BreadcrumbArea,
  EmergencyAlertArea,
  GlobalNotificationsArea,
  Sidebar,
  TopNavigation,
  WidgetZone,
} from "@/components/shell";

type DashboardLayoutProps = {
  children: ReactNode;
};

export function DashboardLayout({ children }: DashboardLayoutProps) {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-950 dark:bg-slate-950 dark:text-white">
      <div className="flex min-h-screen">
        <Sidebar />
        <div className="flex min-w-0 flex-1 flex-col">
          <EmergencyAlertArea />
          <TopNavigation />
          <main className="flex-1 p-workspace">
            <div className="mb-4">
              <BreadcrumbArea />
            </div>
            <WidgetZone zone="dashboard-before" />
            <section className="min-h-[calc(100vh-9rem)] rounded-enterprise border border-slate-200 bg-white p-6 shadow-enterprise dark:border-slate-800 dark:bg-slate-900">
              {children}
            </section>
            <WidgetZone zone="dashboard-after" />
          </main>
        </div>
      </div>
      <GlobalNotificationsArea />
    </div>
  );
}
