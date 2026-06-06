"use client";

import type { ReactNode } from "react";
import { useMemo, useState } from "react";

import { NoResults } from "@/components/ui/empty-state";

export type SearchResult = {
  id: string;
  label: string;
  description: string;
  href?: string;
  category?: string;
};

export function SearchResultsDropdown({ results, emptyState = <SearchEmptyState /> }: { results: SearchResult[]; emptyState?: ReactNode }) {
  return (
    <div className="absolute left-0 right-0 top-full z-dropdown mt-2 rounded-panel border border-slate-200 bg-white p-2 shadow-enterprise dark:border-slate-800 dark:bg-slate-900">
      {results.length === 0 ? (
        emptyState
      ) : (
        <div className="max-h-80 overflow-y-auto">
          {results.map((result) => (
            <a key={result.id} className="block rounded-control px-3 py-2 hover:bg-slate-100 dark:hover:bg-slate-800" href={result.href ?? "#"}>
              <p className="text-sm font-semibold text-slate-950 dark:text-white">{result.label}</p>
              <p className="text-xs text-slate-500 dark:text-slate-400">{result.description}</p>
            </a>
          ))}
        </div>
      )}
    </div>
  );
}

export function SearchEmptyState() {
  return <NoResults className="border-0 bg-transparent p-4" />;
}

export function QuickSearch({ results }: { results: SearchResult[] }) {
  const [query, setQuery] = useState("");
  const filteredResults = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();
    if (!normalizedQuery) {
      return [];
    }
    return results.filter((result) => `${result.label} ${result.description} ${result.category ?? ""}`.toLowerCase().includes(normalizedQuery));
  }, [query, results]);

  return (
    <div className="relative">
      <input
        className="min-h-11 w-full rounded-control border border-slate-300 bg-white px-4 py-2 text-sm outline-none focus:border-primary-500 focus:shadow-focus dark:border-slate-700 dark:bg-slate-950"
        placeholder="Search ANET..."
        value={query}
        onChange={(event) => setQuery(event.target.value)}
      />
      {query ? <SearchResultsDropdown results={filteredResults} /> : null}
    </div>
  );
}

export function GlobalSearchBar(props: { results: SearchResult[] }) {
  return <QuickSearch {...props} />;
}
