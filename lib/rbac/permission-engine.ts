import type { NavigationItem, PermissionKey, RBAContext, RoleKey } from "@/types";

export function hasPermission(permissionKeys: PermissionKey[], requiredPermissions: PermissionKey[]): boolean {
  if (permissionKeys.includes("*")) {
    return true;
  }

  if (requiredPermissions.length === 0) {
    return true;
  }

  return requiredPermissions.every((permission) => permissionKeys.includes(permission));
}

export function hasRole(roleKeys: RoleKey[], allowedRoles?: RoleKey[]): boolean {
  if (!allowedRoles || allowedRoles.length === 0) {
    return true;
  }

  return allowedRoles.some((role) => roleKeys.includes(role));
}

export function canAccessNavigationItem(context: RBAContext, item: NavigationItem): boolean {
  return hasPermission(context.permissionKeys, item.requiredPermissions) && hasRole(context.roleKeys, item.allowedRoles);
}

export function filterNavigationItems(context: RBAContext, items: NavigationItem[]): NavigationItem[] {
  return items
    .filter((item) => canAccessNavigationItem(context, item))
    .map((item) => ({
      ...item,
      children: item.children ? filterNavigationItems(context, item.children) : undefined,
    }))
    .filter((item) => !item.children || item.children.length > 0 || item.href);
}

export function canAccessRoute(context: RBAContext, item: NavigationItem | undefined): boolean {
  if (!item) {
    return false;
  }

  return canAccessNavigationItem(context, item);
}

export function isComponentVisible(context: RBAContext, requiredPermissions: PermissionKey[], allowedRoles?: RoleKey[]): boolean {
  return hasPermission(context.permissionKeys, requiredPermissions) && hasRole(context.roleKeys, allowedRoles);
}
