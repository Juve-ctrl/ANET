"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { usePathname } from "next/navigation";

import { useRBACContext } from "@/hooks";
import { buildSidebarMenus } from "@/navigation";
import { useNavigationStore } from "@/stores";
import { cn } from "@/utils";

export function Sidebar() {
  const pathname = usePathname();
  const context = useRBACContext();
  const collapsed = useNavigationStore((state) => state.sidebarCollapsed);
  const setCollapsed = useNavigationStore((state) => state.setSidebarCollapsed);
  const injectedItems = useNavigationStore((state) => state.injectedItems);
  const menus = buildSidebarMenus(context, injectedItems);

  return (
    <motion.aside
      animate={{ width: collapsed ? "5.25rem" : "18rem" }}
      className="flex h-screen shrink-0 flex-col border-r border-slate-200 bg-slate-950 text-white dark:border-slate-800"
    >
      <div className="flex h-topbar items-center justify-between border-b border-slate-800 px-4">
        <div className={cn("min-w-0", collapsed && "sr-only")}>
          <p className="text-xs font-semibold uppercase tracking-[0.24em] text-primary-300">ANET</p>
          <p className="truncate text-sm font-semibold">Enterprise Shell</p>
        </div>
        <button
          aria-label="Toggle sidebar"
          className="rounded-control border border-slate-700 px-2 py-1 text-sm text-slate-200 hover:border-primary-500"
          type="button"
          onClick={() => setCollapsed(!collapsed)}
        >
          {collapsed ? ">" : "<"}
        </button>
      </div>
      <nav className="scrollbar-thin flex-1 overflow-y-auto px-3 py-4">
        {menus.map((menu) => (
          <section key={menu.id} className="mb-5">
            <p className={cn("mb-2 px-2 text-xs font-semibold uppercase tracking-[0.18em] text-slate-500", collapsed && "sr-only")}>
              {menu.label}
            </p>
            <div className="space-y-1">
              {menu.items.map((item) => {
                const active = pathname === item.href || pathname.startsWith(`${item.href}/`);
                return (
                  <Link
                    key={item.id}
                    className={cn(
                      "flex items-center gap-3 rounded-control px-3 py-2 text-sm font-medium transition",
                      active ? "bg-primary-500 text-white" : "text-slate-300 hover:bg-slate-900 hover:text-white",
                    )}
                    href={item.href}
                    title={collapsed ? item.label : undefined}
                  >
                    <span aria-hidden="true" className="grid size-6 place-items-center rounded-lg bg-white/10 text-xs">
                      {item.label.slice(0, 2).toUpperCase()}
                    </span>
                    <span className={cn("truncate", collapsed && "sr-only")}>{item.label}</span>
                  </Link>
                );
              })}
            </div>
          </section>
        ))}
      </nav>
    </motion.aside>
  );
}
