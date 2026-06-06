import type { EntityStatus, ISODateTime, UUID } from "./common";
import type { RoleKey, UserDepartmentRole } from "./rbac";

export type HospitalLevel = "national_referral" | "regional_referral" | "district" | "specialized";

export type UnitClinicalMode = "clinical" | "administrative" | "diagnostic" | "support" | "oversight";

export type UserDepartmentAssignment = {
  id: UUID;
  userId: UUID;
  hospitalId: UUID;
  departmentId: UUID;
  unitIds: UUID[];
  roles: UserDepartmentRole[];
  primary: boolean;
  assignedAt: ISODateTime;
};

export type Unit = {
  id: UUID;
  departmentId: UUID;
  name: string;
  code: string;
  description: string;
  mode: UnitClinicalMode;
  status: EntityStatus;
};

export type Department = {
  id: UUID;
  hospitalId?: UUID;
  name: string;
  code: string;
  description: string;
  units: Unit[];
  status: EntityStatus;
};

export type Hospital = {
  id: UUID;
  ministryId: UUID;
  name: string;
  code: string;
  level: HospitalLevel;
  region: string;
  district: string;
  departments: Department[];
  status: EntityStatus;
};

export type Ministry = {
  id: UUID;
  name: string;
  code: string;
  hospitals: Hospital[];
  oversightRoles: RoleKey[];
};

export type HospitalHierarchy = {
  ministry: Ministry;
  hospitals: Hospital[];
  departments: Department[];
  units: Unit[];
};
