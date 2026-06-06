"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import type { BreadcrumbItem } from "@/types";

function buildBreadcrumbs(pathname: string): BreadcrumbItem[] {
  const segments = pathname.split("/").filter(Boolean);

  return [
    { label: "ANET", href: "/dashboard" },
    ...segments.map((segment, index) => {
      const href = `/${segments.slice(0, index + 1).join("/")}`;
      return {
        label: segment
          .split("-")
          .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
          .join(" "),
        href,
      };
    }),
  ];
}

export function BreadcrumbArea() {
  const pathname = usePathname();
  const breadcrumbs = buildBreadcrumbs(pathname);

  return (
    <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-sm text-slate-500 dark:text-slate-400">
      {breadcrumbs.map((breadcrumb, index) => (
        <span key={`${breadcrumb.label}-${breadcrumb.href ?? index}`} className="flex items-center gap-2">
          {index > 0 ? <span aria-hidden="true">/</span> : null}
          {breadcrumb.href && index < breadcrumbs.length - 1 ? (
            <Link className="hover:text-primary-700 dark:hover:text-primary-300" href={breadcrumb.href}>
              {breadcrumb.label}
            </Link>
          ) : (
            <span className="font-medium text-slate-800 dark:text-slate-100">{breadcrumb.label}</span>
          )}
        </span>
      ))}
    </nav>
  );
}
