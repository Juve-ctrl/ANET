"use client";

import type { Notification } from "@/types";
import { cn } from "@/utils";

export function NotificationCounter({ count }: { count: number }) {
  if (count === 0) {
    return null;
  }

  return <span className="absolute -right-1 -top-1 grid min-w-5 place-items-center rounded-full bg-status-critical px-1 text-xs font-semibold text-white">{count}</span>;
}

export function NotificationBell({ count = 0 }: { count?: number }) {
  return (
    <button className="relative grid size-10 place-items-center rounded-control border border-slate-200 text-slate-700 hover:border-primary-400 dark:border-slate-800 dark:text-slate-200" type="button">
      <span aria-hidden="true">🔔</span>
      <span className="sr-only">Notifications</span>
      <NotificationCounter count={count} />
    </button>
  );
}

export function NotificationItem({ notification }: { notification: Notification }) {
  return (
    <article className={cn("rounded-control border p-3", notification.read ? "border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900" : "border-primary-200 bg-primary-50 dark:border-primary-900 dark:bg-primary-950")}>
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-sm font-semibold text-slate-950 dark:text-white">{notification.title}</p>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">{notification.message}</p>
        </div>
        <span className="text-xs text-slate-500">{notification.severity}</span>
      </div>
    </article>
  );
}

export function NotificationCard({ notification }: { notification: Notification }) {
  return <NotificationItem notification={notification} />;
}

export function NotificationPanel({ notifications }: { notifications: Notification[] }) {
  return (
    <section className="rounded-panel border border-slate-200 bg-white p-4 shadow-panel dark:border-slate-800 dark:bg-slate-900">
      <div className="flex items-center justify-between">
        <h3 className="text-sm font-semibold text-slate-950 dark:text-white">Notifications</h3>
        <NotificationBell count={notifications.filter((notification) => !notification.read).length} />
      </div>
      <div className="mt-4 space-y-3">
        {notifications.map((notification) => (
          <NotificationItem key={notification.id} notification={notification} />
        ))}
      </div>
    </section>
  );
}
