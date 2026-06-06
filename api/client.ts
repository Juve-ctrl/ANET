import axios, { AxiosHeaders, type AxiosError, type InternalAxiosRequestConfig } from "axios";

import { apiConfig } from "@/api/config";
import { normalizeApiError, type ApiErrorPayload } from "@/api/errors";
import { appConfig } from "@/config";
import { tokenManager } from "@/services/auth/token-manager";
import { useAuthStore } from "@/stores";
import { createUUID } from "@/utils";

type RetriableRequestConfig = InternalAxiosRequestConfig & {
  _retry?: boolean;
};

export const apiClient = axios.create({
  baseURL: apiConfig.baseURL,
  timeout: apiConfig.timeoutMs,
  withCredentials: apiConfig.withCredentials,
});

apiClient.interceptors.request.use(async (config) => {
  const tokens = tokenManager.getTokens();

  if (tokens && tokenManager.shouldRefresh(tokens, appConfig.sessionRefreshSkewSeconds)) {
    const refreshedTokens = await tokenManager.refreshToken();
    if (refreshedTokens) {
      useAuthStore.getState().updateTokens(refreshedTokens);
    }
  }

  const accessToken = tokenManager.getAccessToken();
  const headers = AxiosHeaders.from(config.headers);
  headers.set(apiConfig.requestIdHeaderName, createUUID());
  headers.set(apiConfig.auditHeaderName, JSON.stringify({ source: "anet-frontend", timestamp: new Date().toISOString() }));

  if (accessToken) {
    headers.set("authorization", `Bearer ${accessToken}`);
  }

  config.headers = headers;
  return config;
});

apiClient.interceptors.response.use(
  (response) => response,
  async (error: AxiosError<ApiErrorPayload>) => {
    const originalRequest = error.config as RetriableRequestConfig | undefined;

    if (error.response?.status === 401 && originalRequest && !originalRequest._retry) {
      originalRequest._retry = true;
      const tokens = await tokenManager.refreshToken();

      if (tokens) {
        useAuthStore.getState().updateTokens(tokens);
        const headers = AxiosHeaders.from(originalRequest.headers);
        headers.set("authorization", `Bearer ${tokens.accessToken}`);
        originalRequest.headers = headers;
        return apiClient(originalRequest);
      }
    }

    throw normalizeApiError(error);
  },
);
