export default function AuthFoundationPage() {
  return (
    <section className="rounded-3xl border border-slate-200 bg-white p-8 shadow-enterprise dark:border-slate-800 dark:bg-slate-900">
      <p className="text-sm font-semibold uppercase tracking-[0.24em] text-primary-600">Authentication foundation</p>
      <h1 className="mt-3 text-3xl font-semibold text-slate-950 dark:text-white">ANET access infrastructure</h1>
      <p className="mt-4 text-sm leading-6 text-slate-600 dark:text-slate-300">
        Login workflows will be implemented in a later phase. This route provides the protected auth shell, provider boundary,
        and session infrastructure for future identity screens.
      </p>
    </section>
  );
}
