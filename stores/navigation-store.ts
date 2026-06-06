"use client";

import { create } from "zustand";

import type { NavigationItem, UUID } from "@/types";

type NavigationState = {
  sidebarCollapsed: boolean;
  expandedMenuIds: UUID[];
  injectedItems: NavigationItem[];
  setSidebarCollapsed: (collapsed: boolean) => void;
  toggleMenu: (menuId: UUID) => void;
  registerNavigationItem: (item: NavigationItem) => void;
  unregisterNavigationItem: (itemId: UUID) => void;
};

export const useNavigationStore = create<NavigationState>((set) => ({
  sidebarCollapsed: false,
  expandedMenuIds: [],
  injectedItems: [],
  setSidebarCollapsed: (sidebarCollapsed) => set({ sidebarCollapsed }),
  toggleMenu: (menuId) =>
    set((state) => ({
      expandedMenuIds: state.expandedMenuIds.includes(menuId)
        ? state.expandedMenuIds.filter((id) => id !== menuId)
        : [...state.expandedMenuIds, menuId],
    })),
  registerNavigationItem: (item) =>
    set((state) => ({
      injectedItems: [...state.injectedItems.filter((existing) => existing.id !== item.id), item],
    })),
  unregisterNavigationItem: (itemId) =>
    set((state) => ({
      injectedItems: state.injectedItems.filter((item) => item.id !== itemId),
    })),
}));
