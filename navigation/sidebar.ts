import { routeRegistry } from "@/navigation/routes";
import type { SidebarMenu } from "@/types";

export const sidebarMenus: SidebarMenu[] = [
  {
    id: "61000000-0000-4000-8000-000000000001",
    label: "Enterprise",
    collapsible: true,
    defaultExpanded: true,
    requiredPermissions: ["modules:read"],
    items: [routeRegistry.dashboard, routeRegistry.analytics, routeRegistry.administration],
  },
  {
    id: "61000000-0000-4000-8000-000000000002",
    label: "Care Operations",
    collapsible: true,
    defaultExpanded: true,
    requiredPermissions: ["modules:read"],
    items: [
      routeRegistry.patients,
      routeRegistry.admissions,
      routeRegistry.clinical,
      routeRegistry.laboratory,
      routeRegistry.radiology,
      routeRegistry.pharmacy,
    ],
  },
  {
    id: "61000000-0000-4000-8000-000000000003",
    label: "Institutional Services",
    collapsible: true,
    defaultExpanded: false,
    requiredPermissions: ["modules:read"],
    items: [
      routeRegistry.billing,
      routeRegistry.insurance,
      routeRegistry.hr,
      routeRegistry["public-health"],
      routeRegistry.research,
      routeRegistry.education,
      routeRegistry.mortuary,
      routeRegistry.it,
      routeRegistry.settings,
    ],
  },
];
