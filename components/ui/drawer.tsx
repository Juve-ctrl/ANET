"use client";

import type { ReactNode } from "react";

import { Button } from "@/components/ui/button";
import { cn } from "@/utils";

type DrawerSide = "left" | "right";

type DrawerProps = {
  open: boolean;
  title: string;
  side?: DrawerSide;
  children: ReactNode;
  onClose: () => void;
  className?: string;
};

export function Drawer({ open, title, side = "right", children, onClose, className }: DrawerProps) {
  if (!open) {
    return null;
  }

  return (
    <div className="fixed inset-0 z-overlay bg-slate-950/50 backdrop-blur-sm" role="dialog" aria-modal="true">
      <aside className={cn("fixed top-0 h-full w-full max-w-[32rem] border-slate-200 bg-white shadow-enterprise dark:border-slate-800 dark:bg-slate-900", side === "right" ? "right-0 border-l" : "left-0 border-r", className)}>
        <header className="flex items-center justify-between border-b border-slate-200 px-5 py-4 dark:border-slate-800">
          <h2 className="text-base font-semibold text-slate-950 dark:text-white">{title}</h2>
          <Button variant="ghost" onClick={onClose}>Close</Button>
        </header>
        <div className="h-[calc(100%-4.5rem)] overflow-y-auto p-5">{children}</div>
      </aside>
    </div>
  );
}

export function RightDrawer(props: Omit<DrawerProps, "side">) {
  return <Drawer side="right" {...props} />;
}

export function LeftDrawer(props: Omit<DrawerProps, "side">) {
  return <Drawer side="left" {...props} />;
}

export function PatientDrawer(props: Omit<DrawerProps, "title"> & { patientName: string }) {
  return <Drawer title={`Patient · ${props.patientName}`} {...props} />;
}

export function DepartmentDrawer(props: Omit<DrawerProps, "title"> & { departmentName: string }) {
  return <Drawer title={`Department · ${props.departmentName}`} {...props} />;
}

export function UnitDrawer(props: Omit<DrawerProps, "title"> & { unitName: string }) {
  return <Drawer title={`Unit · ${props.unitName}`} {...props} />;
}

export function DetailsDrawer(props: DrawerProps) {
  return <Drawer {...props} />;
}
