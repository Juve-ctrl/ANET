"use client";

import { create } from "zustand";

import type { Notification, UUID } from "@/types";

type NotificationState = {
  notifications: Notification[];
  addNotification: (notification: Notification) => void;
  markAsRead: (notificationId: UUID) => void;
  clearNotification: (notificationId: UUID) => void;
  clearAll: () => void;
};

export const useNotificationStore = create<NotificationState>((set) => ({
  notifications: [],
  addNotification: (notification) =>
    set((state) => ({
      notifications: [notification, ...state.notifications],
    })),
  markAsRead: (notificationId) =>
    set((state) => ({
      notifications: state.notifications.map((notification) =>
        notification.id === notificationId ? { ...notification, read: true } : notification,
      ),
    })),
  clearNotification: (notificationId) =>
    set((state) => ({
      notifications: state.notifications.filter((notification) => notification.id !== notificationId),
    })),
  clearAll: () => set({ notifications: [] }),
}));
