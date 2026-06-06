export type ThemeMode = "light" | "dark" | "system";

export type ResolvedThemeMode = Exclude<ThemeMode, "system">;

export type ThemePreference = {
  mode: ThemeMode;
  resolvedMode: ResolvedThemeMode;
};

export const themeStorageKey = "anet.theme.mode";

export function resolveThemeMode(mode: ThemeMode, prefersDark: boolean): ResolvedThemeMode {
  if (mode === "system") {
    return prefersDark ? "dark" : "light";
  }

  return mode;
}
