"use client";

import { create } from "zustand";

import { enterpriseRoles, permissions } from "@/constants";
import type { Permission, PermissionKey, Role, RoleKey } from "@/types";

type RBACState = {
  roles: Role[];
  permissions: Permission[];
  activeRoleKeys: RoleKey[];
  activePermissionKeys: PermissionKey[];
  setRoles: (roles: Role[]) => void;
  setPermissions: (permissions: Permission[]) => void;
  setActiveAccess: (roles: RoleKey[], permissions: PermissionKey[]) => void;
};

export const useRBACStore = create<RBACState>((set) => ({
  roles: enterpriseRoles,
  permissions,
  activeRoleKeys: [],
  activePermissionKeys: [],
  setRoles: (roles) => set({ roles }),
  setPermissions: (nextPermissions) => set({ permissions: nextPermissions }),
  setActiveAccess: (activeRoleKeys, activePermissionKeys) => set({ activeRoleKeys, activePermissionKeys }),
}));
