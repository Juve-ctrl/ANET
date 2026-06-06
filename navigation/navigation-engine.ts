import { filterNavigationItems, hasPermission } from "@/lib/rbac";
import { sidebarMenus } from "@/navigation/sidebar";
import type { NavigationItem, RBAContext, SidebarMenu } from "@/types";

export function buildSidebarMenus(context: RBAContext, injectedItems: NavigationItem[]): SidebarMenu[] {
  const injectedMenu: SidebarMenu | null =
    injectedItems.length > 0
      ? {
          id: "61000000-0000-4000-8000-000000000099",
          label: "Injected Modules",
          collapsible: true,
          defaultExpanded: true,
          requiredPermissions: ["modules:read"],
          items: injectedItems,
        }
      : null;

  const menus = injectedMenu ? [...sidebarMenus, injectedMenu] : sidebarMenus;

  return menus
    .filter((menu) => hasPermission(context.permissionKeys, menu.requiredPermissions))
    .map((menu) => ({
      ...menu,
      items: filterNavigationItems(context, menu.items),
    }))
    .filter((menu) => menu.items.length > 0);
}

export function findNavigationItemByHref(items: NavigationItem[], href: string): NavigationItem | undefined {
  for (const item of items) {
    if (item.href === href) {
      return item;
    }

    if (item.children) {
      const childMatch = findNavigationItemByHref(item.children, href);
      if (childMatch) {
        return childMatch;
      }
    }
  }

  return undefined;
}
