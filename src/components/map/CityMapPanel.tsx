"use client";

import {
  ArrowLeft,
  ArrowRight,
  ChevronRight,
  CircleCheck,
  Clock,
  Ellipsis,
  MapPin,
  MapPinOff,
  RotateCcw,
} from "lucide-react";
import { MapStatusBadge, SeverityBadge } from "@/components/map/CivicBadges";
import { Badge } from "@/components/ui/Badge";
import { Button, ButtonLink } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import type { MapIssue } from "@/lib/city-map-data";
import { getMapCategory } from "@/lib/city-map-data";
import { ISSUE_CATEGORIES } from "@/lib/report-issue";

function iconFor(issue: MapIssue) {
  return (
    ISSUE_CATEGORIES.find((item) => item.label === issue.categoryLabel)?.icon ??
    Ellipsis
  );
}

/* ---------- Nearby issues list ---------- */

type NearbyIssuesListProps = {
  issues: MapIssue[];
  totalCount: number;
  filtersActive: boolean;
  onSelect: (issue: MapIssue) => void;
  onResetFilters: () => void;
};

export function NearbyIssuesList({
  issues,
  totalCount,
  filtersActive,
  onSelect,
  onResetFilters,
}: NearbyIssuesListProps) {
  return (
    <Card className="flex flex-col overflow-hidden">
      <div className="flex items-start justify-between gap-3 border-b border-line p-5">
        <div>
          <h2 className="text-lg font-extrabold tracking-tight text-ink">
            Nearby issues
          </h2>
          <p className="mt-1 text-sm text-muted">
            {issues.length} of {totalCount} demo issues shown around Jaipur.
          </p>
        </div>
        <Badge variant="neutral" className="shrink-0">
          Demo data
        </Badge>
      </div>

      {issues.length === 0 ? (
        <div className="flex flex-col items-center px-6 py-10 text-center">
          <span className="flex size-12 items-center justify-center rounded-2xl bg-ivory text-muted">
            <MapPinOff className="size-5" aria-hidden="true" />
          </span>
          <p className="mt-3 text-sm font-bold text-ink">
            No issues match these filters
          </p>
          <p className="mt-1 max-w-xs text-xs leading-relaxed text-muted">
            Try a different category, status or severity to see demo issues
            around Jaipur.
          </p>
          {filtersActive && (
            <Button
              variant="outline"
              size="sm"
              className="mt-4"
              onClick={onResetFilters}
              leftIcon={<RotateCcw className="size-3.5" aria-hidden="true" />}
            >
              Reset Filters
            </Button>
          )}
        </div>
      ) : (
        <ul className="max-h-[420px] divide-y divide-line overflow-y-auto sm:max-h-[460px] xl:max-h-[560px]">
          {issues.map((issue) => {
            const category = getMapCategory(issue.category);
            const Icon = iconFor(issue);
            return (
              <li key={issue.id}>
                <button
                  type="button"
                  onClick={() => onSelect(issue)}
                  aria-label={`Show details for ${issue.title}`}
                  className="group flex w-full items-start gap-3.5 p-4 text-left transition-colors duration-200 hover:bg-ivory/60 focus-visible:bg-ivory/60 sm:px-5"
                >
                  <span
                    className="flex size-10 shrink-0 items-center justify-center rounded-xl"
                    style={{
                      backgroundColor: `${category.color}1a`,
                      color: category.color,
                    }}
                  >
                    <Icon className="size-[18px]" aria-hidden="true" />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="flex items-start justify-between gap-2">
                      <span className="text-sm font-bold leading-snug text-ink transition-colors group-hover:text-brand">
                        {issue.title}
                      </span>
                      <ChevronRight
                        className="mt-0.5 size-4 shrink-0 text-muted/60 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:text-brand"
                        aria-hidden="true"
                      />
                    </span>
                    <span className="mt-1 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-muted">
                      <span className="inline-flex items-center gap-1">
                        <MapPin className="size-3.5" aria-hidden="true" />
                        {issue.area}, Jaipur
                      </span>
                      <span className="font-mono text-[11px]">{issue.id}</span>
                      {issue.isLocal && (
                        <Badge
                          variant="accent"
                          className="px-2 py-0.5 text-[10px]"
                        >
                          Saved in this browser
                        </Badge>
                      )}
                    </span>
                    <span className="mt-2 flex flex-wrap items-center gap-1.5">
                      <MapStatusBadge
                        status={issue.status}
                        className="px-2 py-0.5 text-[11px]"
                      />
                      <SeverityBadge
                        severity={issue.severity}
                        className="px-2 py-0.5 text-[11px]"
                      />
                    </span>
                  </span>
                </button>
              </li>
            );
          })}
        </ul>
      )}

      <p className="border-t border-line px-5 py-3 text-[11px] leading-relaxed text-muted">
        All issues on this map are fictional demo records for Jaipur.
      </p>
    </Card>
  );
}

/* ---------- Issue details panel ---------- */

type IssueDetailsPanelProps = {
  issue: MapIssue;
  onBack: () => void;
};

export function IssueDetailsPanel({ issue, onBack }: IssueDetailsPanelProps) {
  const category = getMapCategory(issue.category);
  const Icon =
    ISSUE_CATEGORIES.find((item) => item.label === issue.categoryLabel)?.icon ??
    Ellipsis;

  return (
    <Card className="flex flex-col overflow-hidden xl:max-h-[calc(100dvh-7.5rem)]">
      <div className="flex items-center justify-between gap-3 border-b border-line px-4 py-3 sm:px-5">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center gap-1.5 rounded-lg px-2 py-1.5 text-xs font-bold text-brand transition-colors hover:bg-brand-soft"
        >
          <ArrowLeft className="size-3.5" aria-hidden="true" />
          Back to nearby issues
        </button>
        <Badge variant="neutral" className="shrink-0">
          {issue.isLocal ? "Saved locally" : "Demo data"}
        </Badge>
      </div>

      <div className="flex min-h-0 flex-1 flex-col gap-5 overflow-y-auto p-5">
        <div className="flex items-start gap-3.5">
          <span
            className="flex size-11 shrink-0 items-center justify-center rounded-xl"
            style={{
              backgroundColor: `${category.color}1a`,
              color: category.color,
            }}
          >
            <Icon className="size-5" aria-hidden="true" />
          </span>
          <div className="min-w-0">
            <p className="text-xs font-semibold text-muted">
              {issue.categoryLabel}
            </p>
            <h2 className="mt-0.5 text-lg font-extrabold leading-snug tracking-tight text-ink">
              {issue.title}
            </h2>
            <p className="mt-1 font-mono text-xs text-muted">{issue.id}</p>
          </div>
        </div>

        <p className="text-sm leading-relaxed text-ink/80">{issue.description}</p>

        <dl className="grid grid-cols-2 gap-x-4 gap-y-3.5 rounded-2xl border border-line bg-ivory/50 p-4 text-sm">
          <div className="col-span-2">
            <dt className="text-xs font-semibold text-muted">Location</dt>
            <dd className="mt-0.5 font-semibold text-ink">
              {issue.area}, Jaipur
            </dd>
          </div>
          <div>
            <dt className="text-xs font-semibold text-muted">Status</dt>
            <dd className="mt-1">
              <MapStatusBadge
                status={issue.status}
                className="px-2 py-0.5 text-[11px]"
              />
            </dd>
          </div>
          <div>
            <dt className="text-xs font-semibold text-muted">Severity</dt>
            <dd className="mt-1">
              <SeverityBadge
                severity={issue.severity}
                className="px-2 py-0.5 text-[11px]"
              />
            </dd>
          </div>
          <div>
            <dt className="text-xs font-semibold text-muted">Reported on</dt>
            <dd className="mt-0.5 font-semibold text-ink">
              {issue.reportedDate}
            </dd>
          </div>
          <div>
            <dt className="text-xs font-semibold text-muted">Complaint ID</dt>
            <dd className="mt-0.5 break-all font-mono text-xs font-semibold text-ink">
              {issue.id}
            </dd>
          </div>
        </dl>

        <div>
          <h3 className="text-xs font-bold uppercase tracking-[0.14em] text-brand/70">
            Progress timeline
          </h3>
          <ol className="mt-3 flex flex-col">
            {issue.timeline.map((step, index) => (
              <li
                key={step.label}
                className="relative flex gap-3 pb-4 last:pb-0"
              >
                {index < issue.timeline.length - 1 && (
                  <span
                    aria-hidden="true"
                    className={`absolute left-[11px] top-6 h-[calc(100%-12px)] w-px ${
                      step.done && issue.timeline[index + 1].done
                        ? "bg-brand/30"
                        : "bg-line"
                    }`}
                  />
                )}
                <span
                  className={`relative flex size-6 shrink-0 items-center justify-center rounded-full border ${
                    step.done
                      ? "border-brand bg-brand text-accent"
                      : "border-line-strong bg-surface text-muted"
                  }`}
                >
                  {step.done ? (
                    <CircleCheck className="size-3.5" aria-hidden="true" />
                  ) : (
                    <Clock className="size-3" aria-hidden="true" />
                  )}
                </span>
                <div className="min-w-0 pt-0.5">
                  <p
                    className={`text-sm font-semibold ${
                      step.done ? "text-ink" : "text-muted"
                    }`}
                  >
                    {step.label}
                  </p>
                  <p className="text-xs text-muted">{step.date}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>

        <p className="text-[11px] leading-relaxed text-muted">
          {issue.isLocal
            ? "This complaint was submitted from the report form and is saved in this browser as demo data. It has not been sent to any municipal authority."
            : "This is a fictional demo record for Jaipur. It is not a real municipal complaint."}
        </p>
      </div>

      <div className="border-t border-line bg-ivory/40 p-4">
        <ButtonLink
          href={issue.fullComplaintHref}
          className="w-full"
          rightIcon={<ArrowRight className="size-4" aria-hidden="true" />}
        >
          View Full Complaint
        </ButtonLink>
      </div>
    </Card>
  );
}
