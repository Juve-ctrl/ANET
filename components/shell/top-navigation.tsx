"use client";

import { useUIStore } from "@/stores";

export function TopNavigation() {
  const themeMode = useUIStore((state) => state.themeMode);
  const setThemeMode = useUIStore((state) => state.setThemeMode);

  return (
    <header className="flex h-topbar items-center justify-between border-b border-slate-200 bg-white/90 px-6 backdrop-blur dark:border-slate-800 dark:bg-slate-950/85">
      <div>
        <p className="text-xs font-semibold uppercase tracking-[0.24em] text-primary-700 dark:text-primary-300">ANET</p>
        <h1 className="text-lg font-semibold text-slate-950 dark:text-white">National E-Health Command Shell</h1>
      </div>
      <div className="flex items-center gap-3">
        <button
          className="rounded-control border border-slate-200 px-3 py-2 text-sm font-medium text-slate-700 shadow-sm transition hover:border-primary-300 hover:text-primary-700 dark:border-slate-800 dark:text-slate-200 dark:hover:border-primary-700"
          type="button"
          onClick={() => setThemeMode(themeMode === "dark" ? "light" : "dark")}
        >
          {themeMode === "dark" ? "Light mode" : "Dark mode"}
        </button>
      </div>
    </header>
  );
}
