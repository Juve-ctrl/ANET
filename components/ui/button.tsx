"use client";

import type { ButtonHTMLAttributes, ReactNode } from "react";

import { RBACGuard } from "@/guards";
import type { PermissionKey, RoleKey } from "@/types";
import { cn } from "@/utils";

export type ButtonVariant = "primary" | "secondary" | "outline" | "ghost" | "danger" | "success" | "emergency" | "icon";

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: ButtonVariant;
  loading?: boolean;
  leftIcon?: ReactNode;
  rightIcon?: ReactNode;
  tooltip?: string;
};

const variantClasses: Record<ButtonVariant, string> = {
  primary: "bg-primary-600 text-white hover:bg-primary-700 focus-visible:shadow-focus",
  secondary: "bg-slate-900 text-white hover:bg-slate-800 dark:bg-slate-100 dark:text-slate-950 dark:hover:bg-white",
  outline: "border border-slate-300 bg-white text-slate-800 hover:border-primary-400 hover:text-primary-700 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100",
  ghost: "text-slate-700 hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-slate-800",
  danger: "bg-status-critical text-white hover:bg-red-700",
  success: "bg-status-success text-white hover:bg-green-700",
  emergency: "animate-emergency-pulse bg-status-emergency text-white shadow-emergency hover:bg-red-800",
  icon: "border border-slate-200 bg-white text-slate-700 hover:border-primary-400 hover:text-primary-700 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-200",
};

export function Button({
  children,
  className,
  variant = "primary",
  loading = false,
  disabled,
  leftIcon,
  rightIcon,
  tooltip,
  type = "button",
  ...props
}: ButtonProps) {
  return (
    <button
      className={cn(
        "inline-flex min-h-10 items-center justify-center gap-2 rounded-control px-4 py-2 text-sm font-semibold transition focus:outline-none disabled:cursor-not-allowed disabled:opacity-55",
        variant === "icon" && "size-10 px-0",
        variantClasses[variant],
        className,
      )}
      disabled={disabled || loading}
      title={tooltip}
      type={type}
      {...props}
    >
      {loading ? <span className="size-4 animate-spin rounded-full border-2 border-current border-t-transparent" /> : leftIcon}
      {variant === "icon" ? <span className={children ? undefined : "sr-only"}>{children}</span> : children}
      {!loading ? rightIcon : null}
    </button>
  );
}

type PermissionAwareButtonProps = ButtonProps & {
  requiredPermissions?: PermissionKey[];
  allowedRoles?: RoleKey[];
  unauthorizedFallback?: ReactNode;
};

export function PermissionAwareButton({
  requiredPermissions = [],
  allowedRoles,
  unauthorizedFallback = null,
  ...props
}: PermissionAwareButtonProps) {
  return (
    <RBACGuard allowedRoles={allowedRoles} fallback={unauthorizedFallback} requiredPermissions={requiredPermissions}>
      <Button {...props} />
    </RBACGuard>
  );
}

export function IconButton(props: ButtonProps) {
  return <Button variant="icon" {...props} />;
}

export function LoadingButton(props: ButtonProps) {
  return <Button loading {...props} />;
}
