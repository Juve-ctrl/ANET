import { apiClient } from "@/api";
import type { AuditLog } from "@/types";

export type AuditEventPayload = Omit<AuditLog, "id" | "createdAt">;

export const auditService = {
  async record(event: AuditEventPayload): Promise<void> {
    await apiClient.post("/audit/events", event);
  },
};
