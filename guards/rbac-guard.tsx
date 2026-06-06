"use client";

import type { ReactNode } from "react";

import { isComponentVisible } from "@/lib/rbac";
import { useRBACContext } from "@/hooks";
import type { PermissionKey, RoleKey } from "@/types";

type RBACGuardProps = {
  children: ReactNode;
  fallback?: ReactNode;
  requiredPermissions?: PermissionKey[];
  allowedRoles?: RoleKey[];
};

export function RBACGuard({ children, fallback = null, requiredPermissions = [], allowedRoles }: RBACGuardProps) {
  const context = useRBACContext();

  if (!isComponentVisible(context, requiredPermissions, allowedRoles)) {
    return <>{fallback}</>;
  }

  return <>{children}</>;
}
