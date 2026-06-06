"use client";

import type { ReactNode } from "react";
import { useEffect } from "react";

import { authService } from "@/services";
import { useAuthStore, useSessionStore } from "@/stores";

type AuthProviderProps = {
  children: ReactNode;
};

export function AuthProvider({ children }: AuthProviderProps) {
  const setAuthenticating = useAuthStore((state) => state.setAuthenticating);
  const setSession = useAuthStore((state) => state.setSession);
  const clearSession = useAuthStore((state) => state.clearSession);
  const setValidating = useSessionStore((state) => state.setValidating);
  const setValidated = useSessionStore((state) => state.setValidated);
  const setValidationError = useSessionStore((state) => state.setValidationError);

  useEffect(() => {
    let mounted = true;

    async function validateSession() {
      setAuthenticating();
      setValidating(true);

      const result = await authService.validateSession();
      if (!mounted) {
        return;
      }

      if (result.valid && result.session) {
        setSession(result.session);
        setValidated(new Date().toISOString());
        return;
      }

      clearSession();
      setValidationError(result.reason ?? "invalid");
    }

    void validateSession();

    return () => {
      mounted = false;
    };
  }, [clearSession, setAuthenticating, setSession, setValidated, setValidating, setValidationError]);

  return <>{children}</>;
}
