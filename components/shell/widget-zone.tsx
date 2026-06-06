import type { ReactNode } from "react";

type WidgetZoneProps = {
  zone: "dashboard-before" | "dashboard-after" | "sidebar-footer" | "topbar-actions";
  children?: ReactNode;
};

export function WidgetZone({ zone, children }: WidgetZoneProps) {
  return (
    <section data-widget-zone={zone} className="contents">
      {children}
    </section>
  );
}
