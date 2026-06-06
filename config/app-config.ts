export const appConfig = {
  name: "ANET",
  fullName: "Advanced National E-Health Network",
  ministryName: "Ministry of Health",
  defaultLocale: "en",
  defaultTimezone: "UTC",
  apiBaseUrl: process.env.NEXT_PUBLIC_ANET_API_BASE_URL ?? "http://localhost:8080/api",
  auditHeaderName: "x-anet-audit-context",
  requestIdHeaderName: "x-anet-request-id",
  sessionRefreshSkewSeconds: 60,
} as const;
