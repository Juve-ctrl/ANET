"use client";

import { hasPermission, hasRole, isComponentVisible } from "@/lib/rbac";
import { useRBACContext } from "@/hooks/use-rbac-context";
import type { PermissionKey, RoleKey } from "@/types";

export function usePermissions() {
  const context = useRBACContext();

  return {
    context,
    can: (requiredPermissions: PermissionKey[]) => hasPermission(context.permissionKeys, requiredPermissions),
    hasRole: (allowedRoles: RoleKey[]) => hasRole(context.roleKeys, allowedRoles),
    canView: (requiredPermissions: PermissionKey[], allowedRoles?: RoleKey[]) =>
      isComponentVisible(context, requiredPermissions, allowedRoles),
  };
}
