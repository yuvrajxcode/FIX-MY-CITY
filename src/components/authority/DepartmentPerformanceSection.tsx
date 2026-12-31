"use client";

import { Building2 } from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import { Card } from "@/components/ui/Card";
import {
  getDepartmentPerformance,
  type DepartmentPerformanceRow,
} from "@/lib/authority-data";
import { useAuthorityComplaints } from "@/components/authority/useAuthorityComplaints";

function StatusCount({
  label,
  value,
  tone,
}: {
  label: string;
  value: number;
  tone?: string;
}) {
  return (
    <div className="min-w-0">
      <dt className="text-[11px] font-semibold uppercase tracking-[0.1em] text-muted">
        {label}
      </dt>
      <dd
        className={`mt-1 text-lg font-extrabold leading-none tracking-tight ${
          tone ?? "text-ink"
        }`}
      >
        {value}
      </dd>
    </div>
  );
}

function DepartmentCard({
  row,
}: {
  row: DepartmentPerformanceRow;
}) {
  const Icon = row.icon;
  return (
    <li className="p-4 sm:px-5">
      <div className="flex items-start gap-3.5">
        <span
          aria-hidden="true"
          className="flex size-10 shrink-0 items-center justify-center rounded-xl"
          style={{ backgroundColor: `${row.color}1a`, color: row.color }}
        >
          <Icon className="size-[18px]" />
        </span>
        <div className="min-w-0">
          <p className="text-sm font-bold leading-snug text-ink">{row.name}</p>
          <p className="mt-0.5 text-xs text-muted">
            {row.assigned === 0
              ? "No complaints assigned"
              : `${row.assigned} complaint${
                  row.assigned === 1 ? "" : "s"
                } assigned`}
          </p>
        </div>
      </div>
      <dl className="mt-4 grid grid-cols-4 gap-3 rounded-xl border border-line bg-ivory/50 p-3">
        <StatusCount label="Assigned" value={row.assigned} />
        <StatusCount label="In progress" value={row.inProgress} tone="text-brand" />
        <StatusCount label="Resolved" value={row.resolved} tone="text-success" />
        <StatusCount label="Pending" value={row.pending} tone="text-warning" />
      </dl>
    </li>
  );
}

/**
 * Department workload table. Every number is counted from the department
 * assigned to each complaint in the demo workspace; departments without
 * assignments show zeros.
 */
export function DepartmentPerformanceSection({
  title = "Department performance",
  showIntro = false,
}: {
  title?: string;
  showIntro?: boolean;
}) {
  const { complaints } = useAuthorityComplaints();
  const rows = getDepartmentPerformance(complaints);
  const totals = rows.reduce(
    (sum, row) => ({
      assigned: sum.assigned + row.assigned,
      inProgress: sum.inProgress + row.inProgress,
      resolved: sum.resolved + row.resolved,
      pending: sum.pending + row.pending,
    }),
    { assigned: 0, inProgress: 0, resolved: 0, pending: 0 }
  );

  return (
    <section
      id="department-performance"
      aria-labelledby="department-performance-heading"
      className="scroll-mt-24"
    >
      <Card className="overflow-hidden">
        <div className="flex flex-col gap-3 border-b border-line p-5 sm:flex-row sm:items-start sm:justify-between sm:gap-4">
          <div className="flex items-start gap-3">
            <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-brand-soft text-brand">
              <Building2 className="size-5" aria-hidden="true" />
            </span>
            <div>
              <h2
                id="department-performance-heading"
                className="text-base font-extrabold tracking-tight text-ink sm:text-lg"
              >
                {title}
              </h2>
              <p className="mt-0.5 max-w-2xl text-sm leading-relaxed text-muted">
                {showIntro
                  ? "Workload and progress for each department, counted from the department assigned to each demo complaint. Departments without assignments show zero."
                  : "Counted from the department assigned to each complaint. Departments without assignments show zero."}
              </p>
            </div>
          </div>
          <Badge variant="neutral" className="w-fit shrink-0">
            Demo assignment data
          </Badge>
        </div>

        {/* Mobile cards */}
        <ul className="divide-y divide-line lg:hidden">
          {rows.map((row) => (
            <DepartmentCard key={row.id} row={row} />
          ))}
        </ul>

        {/* Desktop table */}
        <div className="hidden overflow-x-auto lg:block">
          <table className="w-full min-w-[720px] border-collapse text-left">
            <caption className="sr-only">
              Department workload counted from demo complaint assignments
            </caption>
            <thead>
              <tr className="border-b border-line bg-ivory/60 text-[11px] font-bold uppercase tracking-[0.12em] text-muted">
                <th scope="col" className="px-5 py-3 font-bold">
                  Department
                </th>
                <th scope="col" className="px-4 py-3 text-right font-bold">
                  Assigned
                </th>
                <th scope="col" className="px-4 py-3 text-right font-bold">
                  In progress
                </th>
                <th scope="col" className="px-4 py-3 text-right font-bold">
                  Resolved
                </th>
                <th scope="col" className="px-5 py-3 text-right font-bold">
                  Pending
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-line">
              {rows.map((row) => {
                const Icon = row.icon;
                return (
                  <tr
                    key={row.id}
                    className="transition-colors duration-150 hover:bg-ivory/50"
                  >
                    <th scope="row" className="px-5 py-3.5 font-semibold">
                      <span className="flex items-center gap-3">
                        <span
                          aria-hidden="true"
                          className="flex size-9 shrink-0 items-center justify-center rounded-lg"
                          style={{
                            backgroundColor: `${row.color}1a`,
                            color: row.color,
                          }}
                        >
                          <Icon className="size-4" />
                        </span>
                        <span className="text-sm font-bold text-ink">
                          {row.name}
                        </span>
                      </span>
                    </th>
                    <td className="px-4 py-3.5 text-right text-sm font-bold tabular-nums text-ink">
                      {row.assigned}
                    </td>
                    <td className="px-4 py-3.5 text-right text-sm font-bold tabular-nums text-brand">
                      {row.inProgress}
                    </td>
                    <td className="px-4 py-3.5 text-right text-sm font-bold tabular-nums text-success">
                      {row.resolved}
                    </td>
                    <td className="px-5 py-3.5 text-right text-sm font-bold tabular-nums text-warning">
                      {row.pending}
                    </td>
                  </tr>
                );
              })}
            </tbody>
            <tfoot>
              <tr className="border-t border-line bg-ivory/60 text-sm font-extrabold text-ink">
                <th scope="row" className="px-5 py-3.5">
                  All departments
                </th>
                <td className="px-4 py-3.5 text-right tabular-nums">
                  {totals.assigned}
                </td>
                <td className="px-4 py-3.5 text-right tabular-nums">
                  {totals.inProgress}
                </td>
                <td className="px-4 py-3.5 text-right tabular-nums">
                  {totals.resolved}
                </td>
                <td className="px-5 py-3.5 text-right tabular-nums">
                  {totals.pending}
                </td>
              </tr>
            </tfoot>
          </table>
        </div>

        <p className="border-t border-line px-5 py-3 text-[11px] leading-relaxed text-muted">
          Pending means the complaint is Reported or Assigned and work has not
          started yet. These are fictional demo numbers for the Jaipur preview,
          not real municipal performance data.
        </p>
      </Card>
    </section>
  );
}
