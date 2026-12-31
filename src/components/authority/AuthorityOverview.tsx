"use client";

import {
  ArrowUpRight,
  ChartPie,
  CircleAlert,
  CircleCheck,
  ClipboardList,
  Clock,
  FileText,
  Info,
  MapPin,
  TrendingUp,
} from "lucide-react";
import { useMemo } from "react";
import { DepartmentPerformanceSection } from "@/components/authority/DepartmentPerformanceSection";
import { useAuthorityComplaints } from "@/components/authority/useAuthorityComplaints";
import { Badge } from "@/components/ui/Badge";
import { ButtonLink } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { StatCard } from "@/components/ui/StatCard";
import {
  getAreaOverview,
  getAuthorityStats,
  getCategoryDistribution,
  getComplaintTrend,
  TREND_DAYS,
  type TrendPoint,
} from "@/lib/authority-data";

function TrendChart({ trend }: { trend: TrendPoint[] }) {
  const maxValue = Math.max(
    1,
    ...trend.map((point) => Math.max(point.reported, point.resolved))
  );
  const totalReported = trend.reduce((sum, point) => sum + point.reported, 0);
  const totalResolved = trend.reduce((sum, point) => sum + point.resolved, 0);

  const pct = (value: number) =>
    value > 0 ? `${Math.max((value / maxValue) * 100, 5)}%` : "0%";

  return (
    <Card className="flex min-w-0 flex-col overflow-hidden">
      <div className="flex flex-col gap-3 p-5 sm:flex-row sm:items-start sm:justify-between sm:gap-4">
        <div className="flex items-start gap-3">
          <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-brand-soft text-brand">
            <TrendingUp className="size-5" aria-hidden="true" />
          </span>
          <div>
            <h2
              id="trend-heading"
              className="text-base font-extrabold tracking-tight text-ink sm:text-lg"
            >
              Complaint trend overview
            </h2>
            <p className="mt-0.5 text-sm leading-relaxed text-muted">
              Reported and resolved complaints per day, counted from the demo
              dataset.
            </p>
          </div>
        </div>
        <Badge variant="neutral" className="w-fit shrink-0">
          Illustrative demo data
        </Badge>
      </div>

      <div className="flex flex-wrap items-center gap-x-5 gap-y-2 px-5">
        <span className="inline-flex items-center gap-2 text-xs font-semibold text-ink/80">
          <span
            aria-hidden="true"
            className="size-2.5 rounded-[3px] bg-brand"
          />
          Reported complaints
          <span className="font-extrabold tabular-nums text-ink">
            {totalReported}
          </span>
        </span>
        <span className="inline-flex items-center gap-2 text-xs font-semibold text-ink/80">
          <span
            aria-hidden="true"
            className="size-2.5 rounded-[3px] bg-accent ring-1 ring-inset ring-brand/20"
          />
          Resolved complaints
          <span className="font-extrabold tabular-nums text-ink">
            {totalResolved}
          </span>
        </span>
        <span className="text-[11px] text-muted">
          Last {TREND_DAYS} days · {trend[0]?.label} –{" "}
          {trend[trend.length - 1]?.label} 2026
        </span>
      </div>

      <div className="mt-4 px-4 sm:px-5">
        <div
          aria-hidden="true"
          className="flex h-44 items-end gap-1 border-b border-line sm:h-52 sm:gap-1.5"
        >
          {trend.map((point) => (
            <div
              key={point.dateKey}
              title={`${point.label}: ${point.reported} reported, ${point.resolved} resolved`}
              className="flex h-full flex-1 items-end justify-center gap-[3px]"
            >
              <span
                className="w-[6px] rounded-t-[3px] bg-brand transition-[height] duration-300 sm:w-2"
                style={{ height: pct(point.reported) }}
              />
              <span
                className="w-[6px] rounded-t-[3px] bg-accent ring-1 ring-inset ring-brand/15 transition-[height] duration-300 sm:w-2"
                style={{ height: pct(point.resolved) }}
              />
            </div>
          ))}
        </div>
        <div aria-hidden="true" className="mt-2 flex gap-1 sm:gap-1.5">
          {trend.map((point) => (
            <span
              key={point.dateKey}
              className="flex-1 text-center text-[9px] font-semibold text-muted sm:text-[10px]"
            >
              {point.label.split(" ")[0]}
            </span>
          ))}
        </div>

        <table className="sr-only block">
          <caption>
            Illustrative demo complaint trend for 18 to 31 Dec 2026
          </caption>
          <thead>
            <tr>
              <th scope="col">Date</th>
              <th scope="col">Reported</th>
              <th scope="col">Resolved</th>
            </tr>
          </thead>
          <tbody>
            {trend.map((point) => (
              <tr key={point.dateKey}>
                <th scope="row">{point.label}</th>
                <td>{point.reported}</td>
                <td>{point.resolved}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <p className="mt-auto px-5 pb-4 pt-4 text-[11px] leading-relaxed text-muted">
        Illustrative demo data. Values are counted from the fictional complaint
        records for 18–31 Dec 2026 and change when a demo complaint is marked
        resolved in this workspace. They are not real municipal figures.
      </p>
    </Card>
  );
}

function CategoryDistribution() {
  const { complaints } = useAuthorityComplaints();
  const rows = useMemo(
    () => getCategoryDistribution(complaints),
    [complaints]
  );

  return (
    <Card className="flex min-w-0 flex-col overflow-hidden">
      <div className="flex flex-col gap-3 p-5 sm:flex-row sm:items-start sm:justify-between sm:gap-4">
        <div className="flex items-start gap-3">
          <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-brand-soft text-brand">
            <ChartPie className="size-5" aria-hidden="true" />
          </span>
          <div>
            <h2
              id="category-heading"
              className="text-base font-extrabold tracking-tight text-ink sm:text-lg"
            >
              Category distribution
            </h2>
            <p className="mt-0.5 text-sm leading-relaxed text-muted">
              Share of demo complaints in each civic category.
            </p>
          </div>
        </div>
        <Badge variant="neutral" className="w-fit shrink-0">
          Demo data
        </Badge>
      </div>

      <ul className="flex flex-1 flex-col gap-3.5 px-5 pb-5 pt-4">
        {rows.map((row) => {
          const Icon = row.icon;
          return (
            <li key={row.id}>
              <div className="flex items-center justify-between gap-3 text-sm">
                <span className="flex min-w-0 items-center gap-2 font-semibold text-ink">
                  <Icon
                    className="size-4 shrink-0"
                    style={{ color: row.color }}
                    aria-hidden="true"
                  />
                  <span className="truncate">{row.label}</span>
                </span>
                <span className="shrink-0 font-extrabold tabular-nums text-ink">
                  {row.count}
                  <span className="ml-1.5 text-xs font-semibold text-muted">
                    {row.percent}%
                  </span>
                </span>
              </div>
              <div
                aria-hidden="true"
                className="mt-1.5 h-2 overflow-hidden rounded-full bg-ivory"
              >
                <span
                  className="block h-full rounded-full transition-[width] duration-300"
                  style={{
                    width: `${row.percent}%`,
                    backgroundColor: row.color,
                  }}
                />
              </div>
            </li>
          );
        })}
      </ul>

      <p className="border-t border-line px-5 py-3 text-[11px] leading-relaxed text-muted">
        Counted from the current demo complaint dataset, including reports saved
        in this browser.
      </p>
    </Card>
  );
}

function AreaOverview() {
  const { complaints } = useAuthorityComplaints();
  const { rows, highestCount } = useMemo(
    () => getAreaOverview(complaints),
    [complaints]
  );

  return (
    <section aria-labelledby="area-overview-heading">
      <Card className="overflow-hidden">
        <div className="flex flex-col gap-3 border-b border-line p-5 sm:flex-row sm:items-start sm:justify-between sm:gap-4">
          <div className="flex items-start gap-3">
            <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-brand-soft text-brand">
              <MapPin className="size-5" aria-hidden="true" />
            </span>
            <div>
              <h2
                id="area-overview-heading"
                className="text-base font-extrabold tracking-tight text-ink sm:text-lg"
              >
                Area-wise overview
              </h2>
              <p className="mt-0.5 max-w-2xl text-sm leading-relaxed text-muted">
                Complaint distribution across the Jaipur demo areas. Areas that
                share the highest demo count are highlighted.
                {highestCount > 0 ? ` (${highestCount} complaints)` : ""}
              </p>
            </div>
          </div>
          <div className="flex shrink-0 flex-wrap items-center gap-2">
            <Badge variant="neutral">Demo area data</Badge>
            <ButtonLink
              href="/dashboard/map"
              variant="outline"
              size="sm"
              rightIcon={<ArrowUpRight className="size-3.5" aria-hidden="true" />}
            >
              View City Map
            </ButtonLink>
          </div>
        </div>

        <ul className="grid gap-3 p-4 sm:grid-cols-2 sm:p-5 xl:grid-cols-4">
          {rows.map((row) => {
            const widthPct =
              highestCount > 0
                ? Math.round((row.count / highestCount) * 100)
                : 0;
            return (
              <li
                key={row.name}
                className={`rounded-xl border p-3.5 ${
                  row.highlighted
                    ? "border-[#c7f36b] bg-accent-soft/40"
                    : "border-line bg-ivory/40"
                }`}
              >
                <div className="flex items-start justify-between gap-2">
                  <p className="flex items-center gap-1.5 text-sm font-bold text-ink">
                    <MapPin
                      className="size-3.5 shrink-0 text-brand"
                      aria-hidden="true"
                    />
                    {row.name}
                  </p>
                  {row.highlighted && (
                    <Badge
                      variant="accent"
                      className="shrink-0 px-2 py-0.5 text-[10px]"
                    >
                      High activity
                    </Badge>
                  )}
                </div>
                <div className="mt-2.5 flex items-baseline gap-2">
                  <p className="text-2xl font-extrabold leading-none tracking-tight text-ink">
                    {row.count}
                  </p>
                  <p className="text-xs text-muted">
                    complaint{row.count === 1 ? "" : "s"}
                  </p>
                </div>
                <p className="mt-1.5 text-[11px] text-muted">
                  {row.active} open · {row.resolved} resolved
                </p>
                <div
                  aria-hidden="true"
                  className="mt-2.5 h-1.5 overflow-hidden rounded-full bg-surface"
                >
                  <span
                    className={`block h-full rounded-full ${
                      row.highlighted ? "bg-brand" : "bg-line-strong"
                    }`}
                    style={{ width: `${widthPct}%` }}
                  />
                </div>
              </li>
            );
          })}
        </ul>

        <p className="border-t border-line px-5 py-3 text-[11px] leading-relaxed text-muted">
          All eight areas are fictional demo areas for Jaipur. Local reports
          saved in this browser are counted in the area stated in the report,
          or under &ldquo;Other local areas&rdquo; when the area is not one of
          the eight.
        </p>
      </Card>
    </section>
  );
}

/** Dashboard overview for the demo authority workspace. */
export function AuthorityOverview() {
  const { complaints } = useAuthorityComplaints();
  const stats = useMemo(() => getAuthorityStats(complaints), [complaints]);
  const trend = useMemo(() => getComplaintTrend(complaints), [complaints]);

  const cards = [
    {
      label: "Total Complaints",
      value: stats.total,
      note: "Demo records and local reports",
      icon: ClipboardList,
      tone: "bg-brand-soft text-brand",
    },
    {
      label: "Pending Review",
      value: stats.pendingReview,
      note: "Reported and waiting for review",
      icon: FileText,
      tone: "bg-info-soft text-info",
    },
    {
      label: "In Progress",
      value: stats.inProgress,
      note: "Work underway in demo data",
      icon: Clock,
      tone: "bg-warning-soft text-warning",
    },
    {
      label: "Resolved",
      value: stats.resolved,
      note: "Marked resolved in the record",
      icon: CircleCheck,
      tone: "bg-success-soft text-success",
    },
    {
      label: "Critical Issues",
      value: stats.critical,
      note: "Severity set to Critical",
      icon: CircleAlert,
      tone: "bg-danger-soft text-danger",
    },
  ];

  return (
    <div className="flex flex-col gap-6 lg:gap-8">
      {/* Demo workspace notice */}
      <div className="flex items-start gap-3 rounded-2xl border border-brand/15 bg-brand-soft/50 p-4 text-xs leading-relaxed text-brand">
        <Info className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
        <p>
          <span className="font-bold">Demonstration interface.</span> This
          authority workspace uses fictional demo complaints and reports saved
          in this browser. It is not connected to a real municipal department or
          government database. Status, severity and assignment changes are
          local demo actions only.
        </p>
      </div>

      {/* Summary statistics */}
      <section aria-labelledby="authority-stats-heading">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2
            id="authority-stats-heading"
            className="text-sm font-bold uppercase tracking-[0.14em] text-brand/70"
          >
            City overview
          </h2>
          <Badge variant="neutral">Calculated from the complaint dataset</Badge>
        </div>
        <dl className="mt-4 grid gap-4 sm:grid-cols-2 xl:grid-cols-5">
          {cards.map((card, index) => (
            <div key={card.label} className="h-full">
              <dt className="sr-only">{card.label}</dt>
              <dd className="h-full">
                <StatCard
                  label={card.label}
                  value={card.value}
                  note={card.note}
                  icon={card.icon}
                  tone={card.tone}
                  index={index + 1}
                />
              </dd>
            </div>
          ))}
        </dl>
      </section>

      {/* Trend + category */}
      <div className="grid items-stretch gap-6 xl:grid-cols-[minmax(0,1.45fr)_minmax(0,1fr)]">
        <TrendChart trend={trend} />
        <CategoryDistribution />
      </div>

      {/* Areas */}
      <AreaOverview />

      {/* Departments */}
      <DepartmentPerformanceSection />
    </div>
  );
}
