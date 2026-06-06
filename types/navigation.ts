import type { HealthcareScope, UUID } from "./common";
import type { PermissionKey, RoleKey } from "./rbac";

export type NavigationModuleKey =
  | "dashboard"
  | "patients"
  | "admissions"
  | "clinical"
  | "laboratory"
  | "radiology"
  | "pharmacy"
  | "billing"
  | "insurance"
  | "hr"
  | "public-health"
  | "research"
  | "education"
  | "mortuary"
  | "it"
  | "analytics"
  | "administration"
  | "settings";

export type NavigationItem = {
  id: UUID;
  key: NavigationModuleKey | string;
  label: string;
  href: string;
  description: string;
  scope: HealthcareScope | "global";
  requiredPermissions: PermissionKey[];
  allowedRoles?: RoleKey[];
  departmentCodes?: string[];
  unitCodes?: string[];
  children?: NavigationItem[];
  order: number;
  injectable: boolean;
};

export type SidebarMenu = {
  id: UUID;
  label: string;
  items: NavigationItem[];
  collapsible: boolean;
  defaultExpanded: boolean;
  requiredPermissions: PermissionKey[];
};

export type BreadcrumbItem = {
  label: string;
  href?: string;
};
