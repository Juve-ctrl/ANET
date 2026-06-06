import { apiClient } from "@/api";
import { tokenManager } from "@/services/auth/token-manager";
import type { AuthSession, AuthTokens, SessionValidationResult } from "@/types";

export const authService = {
  async validateSession(): Promise<SessionValidationResult> {
    const tokens = tokenManager.getTokens();

    if (!tokens) {
      return { valid: false, reason: "missing_session" };
    }

    const accessExpiresAt = new Date(tokens.accessTokenExpiresAt).getTime();
    if (accessExpiresAt <= Date.now()) {
      const refreshedTokens = await tokenManager.refreshToken();
      if (!refreshedTokens) {
        return { valid: false, reason: "refresh_failed" };
      }
    }

    try {
      const response = await apiClient.get<AuthSession>("/auth/session");
      return { valid: true, session: response.data };
    } catch {
      return { valid: false, reason: "invalid" };
    }
  },
  persistTokens(tokens: AuthTokens): void {
    tokenManager.setTokens(tokens);
  },
  clearSession(): void {
    tokenManager.clearTokens();
  },
};
