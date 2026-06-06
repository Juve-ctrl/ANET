import type { AxiosError } from "axios";

export type ApiErrorPayload = {
  code: string;
  message: string;
  details?: Record<string, string | number | boolean | null>;
};

export class ApiError extends Error {
  readonly status?: number;
  readonly code: string;
  readonly details?: ApiErrorPayload["details"];

  constructor(message: string, code: string, status?: number, details?: ApiErrorPayload["details"]) {
    super(message);
    this.name = "ApiError";
    this.status = status;
    this.code = code;
    this.details = details;
  }
}

export function normalizeApiError(error: AxiosError<ApiErrorPayload>): ApiError {
  const payload = error.response?.data;
  return new ApiError(
    payload?.message ?? error.message,
    payload?.code ?? "ANET_API_ERROR",
    error.response?.status,
    payload?.details,
  );
}
