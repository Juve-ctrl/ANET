import { appConfig } from "@/config";

export const apiConfig = {
  baseURL: appConfig.apiBaseUrl,
  timeoutMs: 30000,
  withCredentials: true,
  requestIdHeaderName: appConfig.requestIdHeaderName,
  auditHeaderName: appConfig.auditHeaderName,
} as const;
