import type { AuthTokens } from "@/types";

const tokenStorageKey = "anet.auth.tokens";

export const tokenManager = {
  getAccessToken(): string | null {
    return this.getTokens()?.accessToken ?? null;
  },
  getRefreshToken(): string | null {
    return this.getTokens()?.refreshToken ?? null;
  },
  getTokens(): AuthTokens | null {
    if (typeof window === "undefined") {
      return null;
    }

    const rawTokens = window.localStorage.getItem(tokenStorageKey);
    if (!rawTokens) {
      return null;
    }

    try {
      return JSON.parse(rawTokens) as AuthTokens;
    } catch {
      this.clearTokens();
      return null;
    }
  },
  setTokens(tokens: AuthTokens): void {
    if (typeof window === "undefined") {
      return;
    }

    window.localStorage.setItem(tokenStorageKey, JSON.stringify(tokens));
  },
  clearTokens(): void {
    if (typeof window === "undefined") {
      return;
    }

    window.localStorage.removeItem(tokenStorageKey);
  },
  shouldRefresh(tokens: AuthTokens, skewSeconds: number): boolean {
    const expiresAt = new Date(tokens.accessTokenExpiresAt).getTime();
    return expiresAt - Date.now() <= skewSeconds * 1000;
  },
  async refreshToken(): Promise<AuthTokens | null> {
    const refreshToken = this.getRefreshToken();
    if (!refreshToken) {
      return null;
    }

    const response = await fetch(`${process.env.NEXT_PUBLIC_ANET_API_BASE_URL ?? "http://localhost:8080/api"}/auth/refresh`, {
      method: "POST",
      headers: {
        "content-type": "application/json",
      },
      body: JSON.stringify({ refreshToken }),
    });

    if (!response.ok) {
      this.clearTokens();
      return null;
    }

    const tokens = (await response.json()) as AuthTokens;
    this.setTokens(tokens);
    return tokens;
  },
};
