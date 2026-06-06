import { DashboardCard, MetricCard } from "@/components/ui/card";

export function KPICard({ label, value, change }: { label: string; value: string | number; change?: string }) {
  return <MetricCard label={label} unit={change} value={value} />;
}

export function TrendWidget({ title, values }: { title: string; values: number[] }) {
  const max = Math.max(...values, 1);
  return (
    <DashboardCard title={title}>
      <div className="flex h-24 items-end gap-2">
        {values.map((value, index) => (
          <div key={`${value}-${index}`} className="flex-1 rounded-t bg-primary-500" style={{ height: `${Math.max(8, (value / max) * 100)}%` }} />
        ))}
      </div>
    </DashboardCard>
  );
}

export function MetricWidget({ title, value, description }: { title: string; value: string | number; description?: string }) {
  return (
    <DashboardCard title={title}>
      <p className="font-mono text-4xl font-semibold text-slate-950 dark:text-white">{value}</p>
      {description ? <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">{description}</p> : null}
    </DashboardCard>
  );
}

export function SummaryWidget({ title, items }: { title: string; items: Array<{ label: string; value: string | number }> }) {
  return (
    <DashboardCard title={title}>
      <dl className="space-y-3">
        {items.map((item) => (
          <div key={item.label} className="flex items-center justify-between gap-4">
            <dt className="text-sm text-slate-500 dark:text-slate-400">{item.label}</dt>
            <dd className="font-mono text-sm font-semibold text-slate-950 dark:text-white">{item.value}</dd>
          </div>
        ))}
      </dl>
    </DashboardCard>
  );
}
