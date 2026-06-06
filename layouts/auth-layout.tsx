import type { ReactNode } from "react";

type AuthLayoutProps = {
  children: ReactNode;
};

export function AuthLayout({ children }: AuthLayoutProps) {
  return (
    <main className="grid min-h-screen place-items-center bg-gradient-to-br from-primary-50 via-white to-ministry-50 p-6 dark:from-slate-950 dark:via-slate-950 dark:to-primary-950">
      <div className="w-full max-w-xl">
        <div className="mb-8 text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.28em] text-primary-700 dark:text-primary-300">ANET</p>
          <h1 className="mt-3 text-heading-lg font-semibold text-slate-950 dark:text-white">
            Advanced National E-Health Network
          </h1>
        </div>
        {children}
      </div>
    </main>
  );
}
