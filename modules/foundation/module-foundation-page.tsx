import { DashboardLayout } from "@/layouts";
import { routeRegistry } from "@/navigation";
import type { NavigationModuleKey } from "@/types";

type ModuleFoundationPageProps = {
  moduleKey: NavigationModuleKey;
};

export function ModuleFoundationPage({ moduleKey }: ModuleFoundationPageProps) {
  const routeModule = routeRegistry[moduleKey];

  return (
    <DashboardLayout>
      <div className="grid gap-6 lg:grid-cols-[1fr_22rem]">
        <section>
          <p className="text-xs font-semibold uppercase tracking-[0.24em] text-primary-700 dark:text-primary-300">
            Foundation route
          </p>
          <h2 className="mt-3 text-heading-lg font-semibold text-slate-950 dark:text-white">{routeModule.label}</h2>
          <p className="mt-3 max-w-3xl text-body-md text-slate-600 dark:text-slate-300">{routeModule.description}</p>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {[
              ["Scope", routeModule.scope],
              ["Permissions", routeModule.requiredPermissions.join(", ")],
              ["Injection", routeModule.injectable ? "Enabled" : "Core"],
              ["Route", routeModule.href],
            ].map(([label, value]) => (
              <article
                key={label}
                className="rounded-panel border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-950"
              >
                <p className="text-caption font-semibold uppercase text-slate-500 dark:text-slate-400">{label}</p>
                <p className="mt-2 text-sm font-semibold text-slate-900 dark:text-white">{value}</p>
              </article>
            ))}
          </div>
        </section>
        <aside className="rounded-panel border border-primary-100 bg-primary-50 p-5 dark:border-primary-900 dark:bg-primary-950">
          <p className="text-sm font-semibold text-primary-900 dark:text-primary-100">Future module boundary</p>
          <p className="mt-2 text-sm leading-6 text-primary-800 dark:text-primary-200">
            This shell intentionally exposes only enterprise routing, permission metadata, and widget injection zones.
            Domain workflows will be mounted in later phases without changing the foundation architecture.
          </p>
        </aside>
      </div>
    </DashboardLayout>
  );
}
