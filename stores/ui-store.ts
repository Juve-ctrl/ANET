"use client";

import { create } from "zustand";

import type { ThemeMode } from "@/theme";

type UIState = {
  themeMode: ThemeMode;
  commandPaletteOpen: boolean;
  workspaceDensity: "comfortable" | "compact";
  setThemeMode: (themeMode: ThemeMode) => void;
  setCommandPaletteOpen: (open: boolean) => void;
  setWorkspaceDensity: (density: "comfortable" | "compact") => void;
};

export const useUIStore = create<UIState>((set) => ({
  themeMode: "system",
  commandPaletteOpen: false,
  workspaceDensity: "comfortable",
  setThemeMode: (themeMode) => set({ themeMode }),
  setCommandPaletteOpen: (commandPaletteOpen) => set({ commandPaletteOpen }),
  setWorkspaceDensity: (workspaceDensity) => set({ workspaceDensity }),
}));
