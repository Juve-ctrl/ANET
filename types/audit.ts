import type { HealthcareScope, ISODateTime, UUID } from "./common";

export type AuditLog = {
  id: UUID;
  actorUserId: UUID;
  action: string;
  resource: string;
  resourceId?: UUID;
  scope: HealthcareScope | "global";
  hospitalId?: UUID;
  departmentId?: UUID;
  unitId?: UUID;
  ipAddress?: string;
  userAgent?: string;
  requestId?: UUID;
  createdAt: ISODateTime;
  metadata: Record<string, string | number | boolean | null>;
};
