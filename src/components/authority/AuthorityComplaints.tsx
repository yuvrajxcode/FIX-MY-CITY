"use client";

import {
  Info,
  MapPin,
  RotateCcw,
  Search,
  ShieldAlert,
} from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";
import { AuthorityComplaintDetail } from "@/components/authority/AuthorityComplaintDetail";
import { useAuthorityComplaints } from "@/components/authority/useAuthorityComplaints";
import { MapStatusBadge, SeverityBadge } from "@/components/map/CivicBadges";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Field, Input, Select } from "@/components/ui/FormField";
import {
  getCategoryOptions,
  sortAuthorityComplaints,
  type AuthorityStatusId,
} from "@/lib/authority-data";
import { MAP_STATUSES } from "@/lib/city-map-data";
import { DEPARTMENTS } from "@/lib/cityconnect-data";
import { ISSUE_SEVERITIES, type SeverityId } from "@/lib/report-issue";

type StatusFilter = "all" | AuthorityStatusId;
type SeverityFilter = "all" | SeverityId;
type CategoryFilter = "all" | string;

function departmentLabel(id: string | null): string {
  return DEPARTMENTS.find((item) => item.id === id)?.name ?? "Not assigned";
}

export function AuthorityComplaints() {
  const { complaints } = useAuthorityComplaints();

  const [status, setStatus] = useState<StatusFilter>("all");
  const [severity, setSeverity] = useState<SeverityFilter>("all");
  const [category, setCategory] = useState<CategoryFilter>("all");
  const [query, setQuery] = useState("");
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const deepLinkApplied = useRef(false);

  const sorted = useMemo(
    () => sortAuthorityComplaints(complaints),
    [complaints]
  );
  const categoryOptions = useMemo(
    () => getCategoryOptions(complaints),
    [complaints]
  );

  // Open a complaint directly from a link such as
  // /authority/complaints?complaint=FMC-2026-00214 (runs after mount so the
  // page hydrates normally).
  useEffect(() => {
    if (deepLinkApplied.current) return;
    const requested = new URLSearchParams(window.location.search).get(
      "complaint"
    );
    if (!requested) {
      deepLinkApplied.current = true;
      return;
    }
    if (!complaints.some((item) => item.id === requested)) return;
    const timer = window.setTimeout(() => {
      deepLinkApplied.current = true;
      setSelectedId(requested);
    }, 0);
    return () => window.clearTimeout(timer);
  }, [complaints]);

  const filtered = useMemo(() => {
    const needle = query.trim().toLowerCase();
    const categoryLabel =
      category === "all"
        ? null
        : categoryOptions.find((item) => item.id === category)?.label ?? null;

    return sorted.filter((item) => {
      if (status !== "all" && item.status !== status) return false;
      if (severity !== "all" && item.severity !== severity) return false;
      if (categoryLabel !== null && item.categoryLabel !== categoryLabel) {
        return false;
      }
      if (!needle) return true;
      return (
        item.id.toLowerCase().includes(needle) ||
        item.title.toLowerCase().includes(needle) ||
        item.location.toLowerCase().includes(needle) ||
        item.area.toLowerCase().includes(needle)
      );
    });
  }, [sorted, categoryOptions, status, severity, category, query]);

  const filtersActive =
    status !== "all" ||
    severity !== "all" ||
    category !== "all" ||
    query.trim() !== "";

  const resetFilters = () => {
    setStatus("all");
    setSeverity("all");
    setCategory("all");
    setQuery("");
  };

  const selected = complaints.find((item) => item.id === selectedId) ?? null;

  return (
    <div className="flex flex-col gap-6">
      {/* Demo notice */}
      <p className="flex items-start gap-2.5 rounded-2xl border border-line bg-surface px-4 py-3 text-xs leading-relaxed text-muted">
        <Info className="mt-0.5 size-4 shrink-0 text-brand" aria-hidden="true" />
        <span>
          <span className="font-semibold text-ink/80">
            Demo authority workspace.
          </span>{" "}
          Complaints come from the fictional demo dataset and from reports
          saved in this browser. Status, severity and department changes are
          saved locally and are never sent to a municipal department or
          government system.
        </span>
      </p>

      {/* Search and filters */}
      <Card className="p-4 sm:p-5">
        <div className="flex flex-col gap-4">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div className="relative w-full sm:max-w-md">
              <label htmlFor="authority-complaint-search" className="sr-only">
                Search complaints by complaint ID, title or location
              </label>
              <Search
                className="pointer-events-none absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-muted"
                aria-hidden="true"
              />
              <Input
                id="authority-complaint-search"
                type="search"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Search by complaint ID, title or location"
                className="pl-10"
                autoComplete="off"
              />
            </div>
            <Badge variant="neutral" className="w-fit shrink-0">
              {filtered.length} of {complaints.length} shown
            </Badge>
          </div>

          <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-[minmax(0,1fr)_minmax(0,1fr)_minmax(0,1.2fr)_auto] xl:items-end">
            <Field label="Status" htmlFor="authority-filter-status">
              <Select
                id="authority-filter-status"
                value={status}
                onChange={(event) =>
                  setStatus(event.target.value as StatusFilter)
                }
              >
                <option value="all">All</option>
                {MAP_STATUSES.map((item) => (
                  <option key={item.id} value={item.id}>
                    {item.label}
                  </option>
                ))}
              </Select>
            </Field>
            <Field label="Severity" htmlFor="authority-filter-severity">
              <Select
                id="authority-filter-severity"
                value={severity}
                onChange={(event) =>
                  setSeverity(event.target.value as SeverityFilter)
                }
              >
                <option value="all">All</option>
                {ISSUE_SEVERITIES.map((item) => (
                  <option key={item.id} value={item.id}>
                    {item.label}
                  </option>
                ))}
              </Select>
            </Field>
            <Field label="Category" htmlFor="authority-filter-category">
              <Select
                id="authority-filter-category"
                value={category}
                onChange={(event) => setCategory(event.target.value)}
              >
                <option value="all">All Categories</option>
                {categoryOptions.map((item) => (
                  <option key={item.id} value={item.id}>
                    {item.label}
                  </option>
                ))}
              </Select>
            </Field>
            <Button
              variant="outline"
              onClick={resetFilters}
              disabled={!filtersActive}
              leftIcon={<RotateCcw className="size-4" aria-hidden="true" />}
              className="w-full sm:w-fit"
            >
              Reset Filters
            </Button>
          </div>
        </div>
      </Card>

      {/* Results */}
      {filtered.length === 0 ? (
        <Card className="flex flex-col items-center px-6 py-12 text-center">
          <span className="flex size-12 items-center justify-center rounded-2xl bg-ivory text-muted">
            <Search className="size-5" aria-hidden="true" />
          </span>
          <h2 className="mt-3 text-base font-extrabold tracking-tight text-ink">
            No complaints match your filters
          </h2>
          <p className="mt-1 max-w-sm text-sm leading-relaxed text-muted">
            Try a different complaint ID, title, location, status, severity or
            category.
          </p>
          {filtersActive && (
            <Button
              variant="outline"
              size="sm"
              className="mt-4"
              onClick={resetFilters}
              leftIcon={<RotateCcw className="size-3.5" aria-hidden="true" />}
            >
              Reset Filters
            </Button>
          )}
        </Card>
      ) : (
        <>
          {/* Desktop data table */}
          <Card className="hidden overflow-hidden lg:block">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[1000px] border-collapse text-left text-sm">
                <caption className="sr-only">
                  Demo complaints with status, severity and assigned department
                </caption>
                <thead>
                  <tr className="border-b border-line bg-ivory/60 text-[11px] font-bold uppercase tracking-[0.1em] text-muted">
                    <th scope="col" className="px-4 py-3 font-bold">
                      Complaint ID
                    </th>
                    <th scope="col" className="px-4 py-3 font-bold">
                      Issue Title
                    </th>
                    <th scope="col" className="px-4 py-3 font-bold">
                      Category
                    </th>
                    <th scope="col" className="px-4 py-3 font-bold">
                      Area
                    </th>
                    <th scope="col" className="px-4 py-3 font-bold">
                      Reported Date
                    </th>
                    <th scope="col" className="px-4 py-3 font-bold">
                      Severity
                    </th>
                    <th scope="col" className="px-4 py-3 font-bold">
                      Current Status
                    </th>
                    <th scope="col" className="px-4 py-3 font-bold">
                      Assigned Department
                    </th>
                    <th scope="col" className="px-4 py-3 text-right font-bold">
                      Actions
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-line">
                  {filtered.map((item) => (
                    <tr
                      key={item.id}
                      className="transition-colors duration-150 hover:bg-ivory/50"
                    >
                      <th scope="row" className="px-4 py-3.5 align-top">
                        <span className="whitespace-nowrap font-mono text-xs font-semibold text-ink">
                          {item.id}
                        </span>
                      </th>
                      <td className="max-w-[260px] px-4 py-3.5 align-top">
                        <span className="block font-bold leading-snug text-ink">
                          {item.title}
                        </span>
                        {item.isLocal && (
                          <Badge
                            variant="accent"
                            className="mt-1.5 px-2 py-0.5 text-[10px]"
                          >
                            Saved in this browser
                          </Badge>
                        )}
                      </td>
                      <td className="px-4 py-3.5 align-top text-[13px] text-ink/80">
                        {item.categoryLabel}
                      </td>
                      <td className="px-4 py-3.5 align-top">
                        <span className="inline-flex items-start gap-1 text-[13px] text-ink/80">
                          <MapPin
                            className="mt-0.5 size-3.5 shrink-0 text-muted"
                            aria-hidden="true"
                          />
                          {item.area}
                        </span>
                      </td>
                      <td className="whitespace-nowrap px-4 py-3.5 align-top text-[13px] text-ink/80">
                        {item.reportedDate}
                      </td>
                      <td className="px-4 py-3.5 align-top">
                        <SeverityBadge
                          severity={item.severity}
                          className="whitespace-nowrap px-2 py-0.5 text-[11px]"
                        />
                      </td>
                      <td className="px-4 py-3.5 align-top">
                        <MapStatusBadge
                          status={item.status}
                          className="whitespace-nowrap px-2 py-0.5 text-[11px]"
                        />
                      </td>
                      <td className="px-4 py-3.5 align-top">
                        <span
                          className={`text-[13px] font-semibold ${
                            item.departmentId ? "text-ink" : "text-muted"
                          }`}
                        >
                          {departmentLabel(item.departmentId)}
                        </span>
                      </td>
                      <td className="px-4 py-3.5 text-right align-top">
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => setSelectedId(item.id)}
                          aria-label={`Open complaint ${item.id}`}
                        >
                          View Details
                        </Button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="border-t border-line px-4 py-3 text-[11px] leading-relaxed text-muted">
              All records shown are fictional demo complaints or reports saved
              in this browser. The authority workspace is a demonstration
              interface and is not connected to a real municipal department or
              government database.
            </p>
          </Card>

          {/* Mobile cards */}
          <ul className="flex flex-col gap-3 lg:hidden">
            {filtered.map((item) => (
              <li key={item.id}>
                <Card className="p-4">
                  <div className="flex items-start justify-between gap-3">
                    <div className="min-w-0">
                      <span className="font-mono text-[11px] font-semibold text-muted">
                        {item.id}
                      </span>
                      <h3 className="mt-0.5 text-sm font-bold leading-snug text-ink">
                        {item.title}
                      </h3>
                    </div>
                    <MapStatusBadge
                      status={item.status}
                      className="shrink-0 whitespace-nowrap px-2 py-0.5 text-[11px]"
                    />
                  </div>
                  <p className="mt-2 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-muted">
                    <span className="font-semibold text-brand/80">
                      {item.categoryLabel}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span className="inline-flex items-center gap-1">
                      <MapPin className="size-3.5" aria-hidden="true" />
                      {item.area}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>{item.reportedDate}</span>
                  </p>
                  <div className="mt-2.5 flex flex-wrap items-center gap-1.5">
                    <SeverityBadge
                      severity={item.severity}
                      className="px-2 py-0.5 text-[11px]"
                    />
                    <Badge variant="neutral" className="px-2 py-0.5 text-[11px]">
                      {departmentLabel(item.departmentId)}
                    </Badge>
                    {item.isLocal && (
                      <Badge variant="accent" className="px-2 py-0.5 text-[10px]">
                        Saved in this browser
                      </Badge>
                    )}
                  </div>
                  <Button
                    variant="outline"
                    size="sm"
                    className="mt-3 w-full"
                    onClick={() => setSelectedId(item.id)}
                    aria-label={`Open complaint ${item.id}`}
                    leftIcon={
                      <ShieldAlert className="size-3.5" aria-hidden="true" />
                    }
                  >
                    View Details
                  </Button>
                </Card>
              </li>
            ))}
          </ul>
        </>
      )}

      <AuthorityComplaintDetail
        complaint={selected}
        onClose={() => setSelectedId(null)}
        context="complaints"
      />
    </div>
  );
}
