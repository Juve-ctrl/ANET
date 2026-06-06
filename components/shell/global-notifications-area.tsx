"use client";

import { useNotificationStore } from "@/stores";
import { cn } from "@/utils";

export function GlobalNotificationsArea() {
  const notifications = useNotificationStore((state) => state.notifications);
  const unreadCount = notifications.filter((notification) => !notification.read).length;

  if (notifications.length === 0) {
    return null;
  }

  return (
    <aside className="fixed bottom-6 right-6 z-50 w-96 space-y-3">
      <div className="rounded-panel border border-slate-200 bg-white p-4 shadow-enterprise dark:border-slate-800 dark:bg-slate-900">
        <div className="flex items-center justify-between">
          <p className="text-sm font-semibold text-slate-950 dark:text-white">Notifications</p>
          <span className="rounded-full bg-primary-100 px-2 py-1 text-xs font-semibold text-primary-700 dark:bg-primary-950 dark:text-primary-200">
            {unreadCount} unread
          </span>
        </div>
        <div className="mt-3 space-y-2">
          {notifications.slice(0, 3).map((notification) => (
            <article
              key={notification.id}
              className={cn(
                "rounded-control border px-3 py-2 text-sm",
                notification.read
                  ? "border-slate-200 bg-slate-50 text-slate-600 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-400"
                  : "border-primary-200 bg-primary-50 text-primary-900 dark:border-primary-900 dark:bg-primary-950 dark:text-primary-100",
              )}
            >
              <p className="font-medium">{notification.title}</p>
              <p className="mt-1 text-xs opacity-80">{notification.message}</p>
            </article>
          ))}
        </div>
      </div>
    </aside>
  );
}
