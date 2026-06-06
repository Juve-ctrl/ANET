export type UUID = `${string}-${string}-${string}-${string}-${string}`;

export type ISODateTime = string;

export type EntityStatus = "active" | "inactive" | "suspended" | "archived";

export type HealthcareScope = "ministry" | "hospital" | "department" | "unit";

export type StatusSeverity = "normal" | "warning" | "critical" | "emergency" | "success" | "info";

export type PaginatedResponse<TItem> = {
  items: TItem[];
  page: number;
  pageSize: number;
  totalItems: number;
  totalPages: number;
};
