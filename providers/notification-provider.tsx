"use client";

import type { ReactNode } from "react";

type NotificationProviderProps = {
  children: ReactNode;
};

export function NotificationProvider({ children }: NotificationProviderProps) {
  return <>{children}</>;
}
