import type { ISODateTime, StatusSeverity, UUID } from "./common";

export type Notification = {
  id: UUID;
  title: string;
  message: string;
  severity: StatusSeverity;
  read: boolean;
  createdAt: ISODateTime;
  href?: string;
};

export type EmergencyAlert = {
  id: UUID;
  title: string;
  message: string;
  severity: "critical" | "emergency";
  hospitalId?: UUID;
  departmentId?: UUID;
  unitId?: UUID;
  active: boolean;
  createdAt: ISODateTime;
  acknowledgedAt?: ISODateTime;
};
