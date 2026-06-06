"use client";

import type { ReactNode } from "react";
import { useEffect } from "react";

import { useAuthStore, useRBACStore } from "@/stores";

type RBACProviderProps = {
  children: ReactNode;
};

export function RBACProvider({ children }: RBACProviderProps) {
  const user = useAuthStore((state) => state.user);
  const setActiveAccess = useRBACStore((state) => state.setActiveAccess);

  useEffect(() => {
    if (!user) {
      setActiveAccess([], ["modules:read", "notifications:read"]);
      return;
    }

    setActiveAccess(
      user.roles.map((role) => role.key),
      user.permissions,
    );
  }, [setActiveAccess, user]);

  return <>{children}</>;
}
