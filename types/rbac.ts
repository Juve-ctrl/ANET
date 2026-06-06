import type { EntityStatus, HealthcareScope, UUID } from "./common";

export type PermissionAction = "create" | "read" | "update" | "delete" | "approve" | "audit" | "manage" | "export";

export type PermissionResource =
  | "ministry"
  | "hospital"
  | "department"
  | "unit"
  | "analytics"
  | "audit"
  | "users"
  | "roles"
  | "settings"
  | "emergency"
  | "notifications"
  | "modules";

export type PermissionKey = `${PermissionResource}:${PermissionAction}` | "*";

export type Permission = {
  id: UUID;
  key: PermissionKey;
  resource: PermissionResource | "*";
  action: PermissionAction | "*";
  scope: HealthcareScope | "global";
  description: string;
};

export type RoleKey =
  | "ministry_auditor"
  | "hospital_executive"
  | "chief_medical_officer"
  | "head_of_department"
  | "department_staff"
  | "unit_staff"
  | "clinical_staff"
  | "administrative_staff"
  | "it_staff";

export type Role = {
  id: UUID;
  key: RoleKey;
  name: string;
  description: string;
  permissions: PermissionKey[];
  scope: HealthcareScope | "global";
  status: EntityStatus;
};

export type UserDepartmentRole = {
  id: UUID;
  userId: UUID;
  departmentId: UUID;
  unitId?: UUID;
  roleId: UUID;
  effectiveFrom: string;
  effectiveTo?: string;
};

export type RBAContext = {
  userId?: UUID;
  roleKeys: RoleKey[];
  permissionKeys: PermissionKey[];
  hospitalId?: UUID;
  departmentId?: UUID;
  unitId?: UUID;
  scope: HealthcareScope | "global";
};
