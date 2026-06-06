"use client";

import type { ReactNode } from "react";
import { useEffect } from "react";

import { resolveThemeMode, themeStorageKey, type ThemeMode } from "@/theme";
import { useUIStore } from "@/stores";

type ThemeProviderProps = {
  children: ReactNode;
};

export function ThemeProvider({ children }: ThemeProviderProps) {
  const themeMode = useUIStore((state) => state.themeMode);
  const setThemeMode = useUIStore((state) => state.setThemeMode);

  useEffect(() => {
    const storedMode = window.localStorage.getItem(themeStorageKey) as ThemeMode | null;
    if (storedMode === "light" || storedMode === "dark" || storedMode === "system") {
      setThemeMode(storedMode);
    }
  }, [setThemeMode]);

  useEffect(() => {
    const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
    const resolvedMode = resolveThemeMode(themeMode, prefersDark);

    document.documentElement.classList.toggle("dark", resolvedMode === "dark");
    window.localStorage.setItem(themeStorageKey, themeMode);
  }, [themeMode]);

  return <>{children}</>;
}
