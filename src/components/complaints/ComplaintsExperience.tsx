"use client";

import {
  CalendarDays,
  ChevronRight,
  CircleCheck,
  ClipboardList,
  Clock,
  Ellipsis,
  FilePlus2,
  FileText,
  History,
  Info,
  MapPin,
  RotateCcw,
  Search,
  type LucideIcon,
} from "lucide-react";
import { useEffect, useMemo, useRef, useState, useSyncExternalStore } from "react";
import { ComplaintDetailModal } from "@/components/complaints/ComplaintDetailModal";
import { MapStatusBadge, SeverityBadge } from "@/components/map/CivicBadges";
import { Badge } from "@/components/ui/Badge";
import { Button, ButtonLink } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { FilterChip } from "@/components/ui/FilterChip";
import { Input } from "@/components/ui/FormField";
import { StatCard } from "@/components/ui/StatCard";
import { MAP_STATUSES, type MapStatusId } from "@/lib/city-map-data";
import {
  getComplaints,
  getServerComplaints,
  ISSUE_CATEGORIES,
  subscribeComplaints,
} from "@/lib/report-issue";
import { buildTrackedComplaints, type TrackedComplaint } from "@/lib/tracking-data";

type StatusFilter = "all" | MapStatusId;

const categoryIcons: Record<string, LucideIcon> = Object.fromEntries(
  ISSUE_CATEGORIES.map((item) => [item.label, item.icon])
);

export function ComplaintsExperience() {
  const [status, setStatus] = useState<StatusFilter>("all");
  const [query, setQuery] = useState("");
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const deepLinkApplied = useRef(false);

  // Complaints saved from the report form in this browser (Task 04 store).
  const localRecords = useSyncExternalStore(
    subscribeComplaints,
    getComplaints,
    getServerComplaints
  );

  const tracked = useMemo(() => buildTrackedComplaints(localRecords), [localRecords]);

  // Open a complaint directly from a link such as
  // /dashboard/complaints?complaint=FMC-2026-00125 (after mount, so the
  // static page hydrates without a mismatch).
  useEffect(() => {
    if (deepLinkApplied.current) return;
    const requested = new URLSearchParams(window.location.search).get("complaint");
    if (!requested) {
      deepLinkApplied.current = true;
      return;
    }
    // Local records arrive after hydration; wait until the record is present.
    if (!tracked.some((item) => item.id === requested)) return;
    const timer = window.setTimeout(() => {
      deepLinkApplied.current = true;
      setSelectedId(requested);
    }, 0);
    return () => window.clearTimeout(timer);
  }, [tracked]);

  const summary = useMemo(() => {
    return {
      total: tracked.length,
      reported: tracked.filter((item) => item.status === "reported").length,
      assigned: tracked.filter((item) => item.status === "assigned").length,
      inProgress: tracked.filter((item) => item.status === "in_progress").length,
      resolved: tracked.filter((item) => item.status === "resolved").length,
    };
  }, [tracked]);

  const filtered = useMemo(() => {
    const needle = query.trim().toLowerCase();
    return tracked.filter((item) => {
      if (status !== "all" && item.status !== status) return false;
      if (!needle) return true;
      return (
        item.title.toLowerCase().includes(needle) ||
        item.id.toLowerCase().includes(needle)
      );
    });
  }, [tracked, status, query]);

  const filtersActive = status !== "all" || query.trim() !== "";
  const selected = tracked.find((item) => item.id === selectedId) ?? null;

  const resetFilters = () => {
    setStatus("all");
    setQuery("");
  };

  const statusCounts: Record<StatusFilter, number> = {
    all: summary.total,
    reported: summary.reported,
    assigned: summary.assigned,
    in_progress: summary.inProgress,
    resolved: summary.resolved,
  };

  const stats = [
    {
      label: "Total Complaints",
      value: summary.total,
      note: "Saved here and demo records",
      icon: ClipboardList,
      tone: "bg-brand-soft text-brand",
    },
    {
      label: "Reported",
      value: summary.reported,
      note: "Waiting for review",
      icon: FileText,
      tone: "bg-info-soft text-info",
    },
    {
      label: "In Progress",
      value: summary.inProgress,
      note: "Action is being taken",
      icon: Clock,
      tone: "bg-warning-soft text-warning",
    },
    {
      label: "Resolved",
      value: summary.resolved,
      note: "Closed in the record",
      icon: CircleCheck,
      tone: "bg-success-soft text-success",
    },
  ];

  return (
    <div className="flex flex-col gap-6 lg:gap-8">
      {/* Overview */}
      <section aria-labelledby="complaint-overview-heading">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2
            id="complaint-overview-heading"
            className="text-sm font-bold uppercase tracking-[0.14em] text-brand/70"
          >
            Complaint overview
          </h2>
          <Badge variant="neutral">Calculated from saved records</Badge>
        </div>
        <dl className="mt-4 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {stats.map((stat, index) => (
            <div key={stat.label} className="h-full">
              <dt className="sr-only">{stat.label}</dt>
              <dd className="h-full">
                <StatCard
                  label={stat.label}
                  value={stat.value}
                  note={stat.note}
                  icon={stat.icon}
                  tone={stat.tone}
                  index={index}
                />
              </dd>
            </div>
          ))}
        </dl>
      </section>

      {/* Search and filters */}
      <Card className="p-4 sm:p-5">
        <div className="flex flex-col gap-4">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div className="relative w-full sm:max-w-sm">
              <label htmlFor="complaint-search" className="sr-only">
                Search complaints by title or complaint ID
              </label>
              <Search
                className="pointer-events-none absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-muted"
                aria-hidden="true"
              />
              <Input
                id="complaint-search"
                type="search"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Search by title or complaint ID"
                className="pl-10"
                autoComplete="off"
              />
            </div>
            <Badge variant="neutral" className="w-fit shrink-0">
              {filtered.length} of {tracked.length} shown
            </Badge>
          </div>

          <div
            role="group"
            aria-label="Filter complaints by status"
            className="flex flex-wrap items-center gap-2"
          >
            <FilterChip
              active={status === "all"}
              onClick={() => setStatus("all")}
              count={statusCounts.all}
            >
              All
            </FilterChip>
            {MAP_STATUSES.map((item) => (
              <FilterChip
                key={item.id}
                active={status === item.id}
                onClick={() => setStatus(item.id)}
                count={statusCounts[item.id]}
              >
                {item.label}
              </FilterChip>
            ))}
          </div>
        </div>
      </Card>

      <p className="flex items-start gap-2.5 rounded-2xl border border-line bg-surface px-4 py-3 text-xs leading-relaxed text-muted">
        <Info className="mt-0.5 size-4 shrink-0 text-brand" aria-hidden="true" />
        <span>
          <span className="font-semibold text-ink/80">
            Complaint records are saved locally.
          </span>{" "}
          Complaints you submit from the report form stay in this browser.
          Records marked &ldquo;Demo record&rdquo; are fictional examples. None of
          these complaints are sent to a municipal authority.
        </span>
      </p>

      {/* List */}
      {tracked.length === 0 ? (
        <Card className="flex flex-col items-center px-6 py-12 text-center sm:py-16">
          <span className="flex size-14 items-center justify-center rounded-2xl bg-brand-soft text-brand">
            <ClipboardList className="size-6" aria-hidden="true" />
          </span>
          <h2 className="mt-4 text-lg font-extrabold tracking-tight text-ink">
            No complaints yet
          </h2>
          <p className="mt-1.5 max-w-md text-sm leading-relaxed text-muted">
            You have not reported an issue yet. Submit a report and it will
            appear here so you can follow its progress.
          </p>
          <ButtonLink
            href="/dashboard/report"
            className="mt-5"
            leftIcon={<FilePlus2 className="size-4" aria-hidden="true" />}
          >
            Report an Issue
          </ButtonLink>
        </Card>
      ) : filtered.length === 0 ? (
        <Card className="flex flex-col items-center px-6 py-12 text-center">
          <span className="flex size-12 items-center justify-center rounded-2xl bg-ivory text-muted">
            <Search className="size-5" aria-hidden="true" />
          </span>
          <h2 className="mt-3 text-base font-extrabold tracking-tight text-ink">
            No complaints match your search
          </h2>
          <p className="mt-1 max-w-sm text-sm leading-relaxed text-muted">
            Try a different title, complaint ID or status filter to find the
            complaint you are looking for.
          </p>
          <div className="mt-4 flex flex-wrap items-center justify-center gap-2">
            {filtersActive && (
              <Button
                variant="outline"
                size="sm"
                onClick={resetFilters}
                leftIcon={<RotateCcw className="size-3.5" aria-hidden="true" />}
              >
                Clear Filters
              </Button>
            )}
            <ButtonLink
              href="/dashboard/report"
              variant="ghost"
              size="sm"
              leftIcon={<FilePlus2 className="size-3.5" aria-hidden="true" />}
            >
              Report an Issue
            </ButtonLink>
          </div>
        </Card>
      ) : (
        <ul className="grid gap-4 xl:grid-cols-2">
          {filtered.map((item) => (
            <li key={item.id} className="h-full">
              <ComplaintCard
                complaint={item}
                onOpen={() => setSelectedId(item.id)}
              />
            </li>
          ))}
        </ul>
      )}

      <ComplaintDetailModal complaint={selected} onClose={() => setSelectedId(null)} />
    </div>
  );
}

function ComplaintCard({
  complaint,
  onOpen,
}: {
  complaint: TrackedComplaint;
  onOpen: () => void;
}) {
  const Icon = categoryIcons[complaint.categoryLabel] ?? Ellipsis;

  return (
    <Card className="h-full overflow-hidden transition-all duration-300 hover:border-line-strong hover:shadow-lift">
      <button
        type="button"
        onClick={onOpen}
        aria-label={`Open complaint ${complaint.id}: ${complaint.title}`}
        className="group flex w-full items-start gap-3.5 p-5 text-left"
      >
        <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-brand-soft text-brand transition-colors duration-300 group-hover:bg-brand group-hover:text-accent">
          <Icon className="size-5" aria-hidden="true" />
        </span>
        <span className="min-w-0 flex-1">
          <span className="flex flex-wrap items-center gap-x-2 gap-y-1">
            <span className="font-mono text-[11px] font-semibold text-muted">
              {complaint.id}
            </span>
            <span className="text-[11px] font-bold uppercase tracking-[0.12em] text-brand/70">
              {complaint.categoryLabel}
            </span>
          </span>
          <span className="mt-1 block text-[15px] font-bold leading-snug text-ink transition-colors duration-200 group-hover:text-brand">
            {complaint.title}
          </span>
          <span className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1.5 text-xs text-muted">
            <span className="inline-flex items-center gap-1">
              <MapPin className="size-3.5" aria-hidden="true" />
              {complaint.location}
            </span>
            <span className="inline-flex items-center gap-1">
              <CalendarDays className="size-3.5" aria-hidden="true" />
              {complaint.submittedOn}
            </span>
          </span>
          <span className="mt-3 flex flex-wrap items-center gap-1.5">
            <MapStatusBadge
              status={complaint.status}
              className="px-2 py-0.5 text-[11px]"
            />
            <SeverityBadge
              severity={complaint.severity}
              className="px-2 py-0.5 text-[11px]"
            />
            {complaint.isLocal ? (
              <Badge variant="accent" className="px-2 py-0.5 text-[10px]">
                Saved in this browser
              </Badge>
            ) : (
              <Badge variant="neutral" className="px-2 py-0.5 text-[10px]">
                Demo record
              </Badge>
            )}
          </span>
          <span className="mt-3 flex items-start gap-1.5 border-t border-line pt-3 text-[11px] leading-relaxed text-muted">
            <History className="mt-0.5 size-3.5 shrink-0" aria-hidden="true" />
            <span>
              <span className="font-semibold text-ink/75">Last update:</span>{" "}
              {complaint.lastUpdate}
            </span>
          </span>
        </span>
        <ChevronRight
          className="mt-1 size-4 shrink-0 text-muted/50 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:text-brand"
          aria-hidden="true"
        />
      </button>
    </Card>
  );
}
