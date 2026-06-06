import type { NavigationItem } from "@/types";

export type ModuleRegistration = {
  navigationItem: NavigationItem;
  mountPoint: "workspace" | "sidebar" | "topbar" | "dashboard-widget";
  version: string;
  enabled: boolean;
};

export type ModuleRegistry = {
  modules: ModuleRegistration[];
  register: (module: ModuleRegistration) => ModuleRegistry;
  unregister: (navigationItemId: NavigationItem["id"]) => ModuleRegistry;
};

export function createModuleRegistry(modules: ModuleRegistration[] = []): ModuleRegistry {
  return {
    modules,
    register: (module) =>
      createModuleRegistry([...modules.filter((existing) => existing.navigationItem.id !== module.navigationItem.id), module]),
    unregister: (navigationItemId) =>
      createModuleRegistry(modules.filter((module) => module.navigationItem.id !== navigationItemId)),
  };
}
