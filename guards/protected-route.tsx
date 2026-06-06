"use client";

import { usePathname, useRouter } from "next/navigation";
import type { ReactNode } from "react";
import { useEffect } from "react";

import { routeItems } from "@/navigation";
import { canAccessRoute } from "@/lib/rbac";
import { useAuthStore } from "@/stores";
import { useRBACContext } from "@/hooks";

type ProtectedRouteProps = {
  children: ReactNode;
};

const publicRoutePrefixes = ["/auth"];

export function ProtectedRoute({ children }: ProtectedRouteProps) {
  const router = useRouter();
  const pathname = usePathname();
  const authStatus = useAuthStore((state) => state.status);
  const context = useRBACContext();

  useEffect(() => {
    if (publicRoutePrefixes.some((prefix) => pathname.startsWith(prefix))) {
      return;
    }

    if (authStatus === "unauthenticated") {
      router.replace("/auth");
      return;
    }

    const route = routeItems.find((item) => pathname === item.href || pathname.startsWith(`${item.href}/`));
    if (authStatus === "authenticated" && route && !canAccessRoute(context, route)) {
      router.replace("/dashboard");
    }
  }, [authStatus, context, pathname, router]);

  return <>{children}</>;
}
