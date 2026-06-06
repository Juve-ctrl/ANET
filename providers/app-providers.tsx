"use client";

import type { ReactNode } from "react";

import { ProtectedRoute } from "@/guards";
import { AuthProvider } from "@/providers/auth-provider";
import { NotificationProvider } from "@/providers/notification-provider";
import { QueryProvider } from "@/providers/query-provider";
import { RBACProvider } from "@/providers/rbac-provider";
import { ThemeProvider } from "@/providers/theme-provider";

type AppProvidersProps = {
  children: ReactNode;
};

export function AppProviders({ children }: AppProvidersProps) {
  return (
    <QueryProvider>
      <ThemeProvider>
        <AuthProvider>
          <RBACProvider>
            <NotificationProvider>
              <ProtectedRoute>{children}</ProtectedRoute>
            </NotificationProvider>
          </RBACProvider>
        </AuthProvider>
      </ThemeProvider>
    </QueryProvider>
  );
}
