"use client";

import type { ReactNode } from "react";
import { useMemo, useState } from "react";

import { Button } from "@/components/ui/button";
import { NoData } from "@/components/ui/empty-state";
import { RBACGuard } from "@/guards";
import type { PermissionKey, RoleKey } from "@/types";
import { cn } from "@/utils";

export type TableColumn<TRow> = {
  id: string;
  header: ReactNode;
  cell: (row: TRow) => ReactNode;
  sortValue?: (row: TRow) => string | number;
  filterValue?: (row: TRow) => string;
  exportValue?: (row: TRow) => string;
  visible?: boolean;
  requiredPermissions?: PermissionKey[];
  allowedRoles?: RoleKey[];
};

export type DataTableProps<TRow> = {
  rows: TRow[];
  columns: TableColumn<TRow>[];
  getRowId: (row: TRow) => string;
  title?: string;
  pageSize?: number;
  enableBulkSelection?: boolean;
  exportReady?: boolean;
  emptyState?: ReactNode;
};

export function DataTable<TRow>({
  rows,
  columns,
  getRowId,
  title,
  pageSize = 10,
  enableBulkSelection = false,
  exportReady = false,
  emptyState = <NoData />,
}: DataTableProps<TRow>) {
  const [sortColumnId, setSortColumnId] = useState<string | null>(null);
  const [sortDirection, setSortDirection] = useState<"asc" | "desc">("asc");
  const [filter, setFilter] = useState("");
  const [page, setPage] = useState(1);
  const [visibleColumnIds, setVisibleColumnIds] = useState<string[]>(columns.filter((column) => column.visible !== false).map((column) => column.id));
  const [selectedRowIds, setSelectedRowIds] = useState<string[]>([]);

  const visibleColumns = columns.filter((column) => visibleColumnIds.includes(column.id));

  const filteredRows = useMemo(() => {
    const normalizedFilter = filter.trim().toLowerCase();
    const nextRows = normalizedFilter
      ? rows.filter((row) => columns.some((column) => column.filterValue?.(row).toLowerCase().includes(normalizedFilter)))
      : rows;

    if (!sortColumnId) {
      return nextRows;
    }

    const sortColumn = columns.find((column) => column.id === sortColumnId);
    const sortValue = sortColumn?.sortValue;
    if (!sortValue) {
      return nextRows;
    }

    return [...nextRows].sort((left, right) => {
      const leftValue = sortValue(left);
      const rightValue = sortValue(right);
      if (leftValue === rightValue) {
        return 0;
      }
      const result = Number(leftValue > rightValue) || -1;
      return sortDirection === "asc" ? result : -result;
    });
  }, [columns, filter, rows, sortColumnId, sortDirection]);

  const totalPages = Math.max(1, Math.ceil(filteredRows.length / pageSize));
  const paginatedRows = filteredRows.slice((page - 1) * pageSize, page * pageSize);

  function toggleSort(column: TableColumn<TRow>) {
    if (!column.sortValue) {
      return;
    }

    if (sortColumnId === column.id) {
      setSortDirection(sortDirection === "asc" ? "desc" : "asc");
      return;
    }

    setSortColumnId(column.id);
    setSortDirection("asc");
  }

  function toggleColumn(columnId: string) {
    setVisibleColumnIds((current) => (current.includes(columnId) ? current.filter((id) => id !== columnId) : [...current, columnId]));
  }

  function toggleRow(rowId: string) {
    setSelectedRowIds((current) => (current.includes(rowId) ? current.filter((id) => id !== rowId) : [...current, rowId]));
  }

  return (
    <section className="rounded-panel border border-slate-200 bg-white shadow-panel dark:border-slate-800 dark:bg-slate-900">
      <div className="flex flex-col gap-3 border-b border-slate-200 p-4 md:flex-row md:items-center md:justify-between dark:border-slate-800">
        <div>
          {title ? <h3 className="text-sm font-semibold text-slate-950 dark:text-white">{title}</h3> : null}
          <p className="text-xs text-slate-500 dark:text-slate-400">{filteredRows.length} records</p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <input
            className="rounded-control border border-slate-300 bg-white px-3 py-2 text-sm outline-none focus:border-primary-500 dark:border-slate-700 dark:bg-slate-950"
            placeholder="Filter records..."
            value={filter}
            onChange={(event) => {
              setFilter(event.target.value);
              setPage(1);
            }}
          />
          {exportReady ? <Button variant="outline">Export ready</Button> : null}
        </div>
      </div>
      <div className="border-b border-slate-200 p-3 dark:border-slate-800">
        <div className="flex flex-wrap gap-2">
          {columns.map((column) => (
            <button
              key={column.id}
              className={cn("rounded-full px-3 py-1 text-xs font-semibold ring-1 ring-inset", visibleColumnIds.includes(column.id) ? "bg-primary-50 text-primary-700 ring-primary-200" : "bg-slate-100 text-slate-500 ring-slate-200")}
              type="button"
              onClick={() => toggleColumn(column.id)}
            >
              {column.id}
            </button>
          ))}
        </div>
      </div>
      {paginatedRows.length === 0 ? (
        <div className="p-4">{emptyState}</div>
      ) : (
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-slate-200 text-sm dark:divide-slate-800">
            <thead className="bg-slate-50 dark:bg-slate-950">
              <tr>
                {enableBulkSelection ? <th className="w-12 px-4 py-3" /> : null}
                {visibleColumns.map((column) => (
                  <RBACGuard key={column.id} allowedRoles={column.allowedRoles} requiredPermissions={column.requiredPermissions ?? []}>
                    <th className="px-4 py-3 text-left font-semibold text-slate-600 dark:text-slate-300">
                      <button className="inline-flex items-center gap-1" type="button" onClick={() => toggleSort(column)}>
                        {column.header}
                        {sortColumnId === column.id ? <span>{sortDirection === "asc" ? "↑" : "↓"}</span> : null}
                      </button>
                    </th>
                  </RBACGuard>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
              {paginatedRows.map((row) => {
                const rowId = getRowId(row);
                return (
                  <tr key={rowId} className="hover:bg-slate-50 dark:hover:bg-slate-950">
                    {enableBulkSelection ? (
                      <td className="px-4 py-3">
                        <input checked={selectedRowIds.includes(rowId)} type="checkbox" onChange={() => toggleRow(rowId)} />
                      </td>
                    ) : null}
                    {visibleColumns.map((column) => (
                      <RBACGuard key={`${rowId}-${column.id}`} allowedRoles={column.allowedRoles} requiredPermissions={column.requiredPermissions ?? []}>
                        <td className="px-4 py-3 text-slate-700 dark:text-slate-200">{column.cell(row)}</td>
                      </RBACGuard>
                    ))}
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
      <div className="flex items-center justify-between border-t border-slate-200 px-4 py-3 text-sm dark:border-slate-800">
        <p className="text-slate-500 dark:text-slate-400">{selectedRowIds.length} selected</p>
        <div className="flex items-center gap-2">
          <Button disabled={page === 1} variant="outline" onClick={() => setPage((current) => Math.max(1, current - 1))}>
            Previous
          </Button>
          <span className="text-slate-600 dark:text-slate-300">
            {page} / {totalPages}
          </span>
          <Button disabled={page === totalPages} variant="outline" onClick={() => setPage((current) => Math.min(totalPages, current + 1))}>
            Next
          </Button>
        </div>
      </div>
    </section>
  );
}
