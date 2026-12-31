"use client";

import {
  ArrowRight,
  Check,
  ChevronRight,
  Route as RouteIcon,
  TriangleAlert,
  X,
} from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Field, Select } from "@/components/ui/FormField";
import {
  ACCESS_CATEGORIES,
  getAccessCategory,
  ROUTE_PLACES,
  type AccessCategoryId,
  type AccessIssue,
  type DemoRoute,
  type RoutePlaceId,
} from "@/lib/safe-routes-data";
import { cn } from "@/lib/utils";

type RoutePanelProps = {
  startId: RoutePlaceId;
  endId: RoutePlaceId;
  onStartChange: (value: RoutePlaceId) => void;
  onEndChange: (value: RoutePlaceId) => void;
  onShowRoute: () => void;
  routeError: string | null;
  activeRoute: DemoRoute | null;
  routeConcerns: AccessIssue[];
  categoryFilter: "all" | AccessCategoryId;
  onCategoryChange: (value: "all" | AccessCategoryId) => void;
  categoryCounts: Map<AccessCategoryId, number>;
  selectedIssue: AccessIssue | null;
  onSelectConcern: (issue: AccessIssue) => void;
  onCloseIssue: () => void;
};

function SelectedReportCard({
  issue,
  onClose,
}: {
  issue: AccessIssue;
  onClose: () => void;
}) {
  const category = getAccessCategory(issue.category);
  const Icon = category.icon;
  return (
    <Card className="border-brand/30 p-5">
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <span
            className="flex size-9 items-center justify-center rounded-lg"
            style={{
              backgroundColor: `${category.color}1a`,
              color: category.color,
            }}
          >
            <Icon className="size-4" aria-hidden="true" />
          </span>
          <div>
            <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-brand/70">
              Selected report
            </p>
            <p className="text-xs font-semibold text-muted">
              {category.label}
            </p>
          </div>
        </div>
        <button
          type="button"
          onClick={onClose}
          aria-label="Close report details"
          className="flex size-8 shrink-0 items-center justify-center rounded-lg text-muted transition-colors hover:bg-ivory hover:text-ink"
        >
          <X className="size-4" aria-hidden="true" />
        </button>
      </div>
      <h2 className="mt-3 text-base font-extrabold leading-snug tracking-tight text-ink">
        {issue.title}
      </h2>
      <p className="mt-1 font-mono text-xs text-muted">
        {issue.id} · {issue.area}, Jaipur
      </p>
      <p className="mt-3 text-sm leading-relaxed text-ink/80">
        {issue.description}
      </p>
      <p className="mt-3 text-xs text-muted">Reported on {issue.reportedDate}</p>
      <p className="mt-3 text-[11px] leading-relaxed text-muted">
        Fictional demo report for Jaipur. It is not a verified accessibility
        audit.
      </p>
    </Card>
  );
}

export function RoutePanel({
  startId,
  endId,
  onStartChange,
  onEndChange,
  onShowRoute,
  routeError,
  activeRoute,
  routeConcerns,
  categoryFilter,
  onCategoryChange,
  categoryCounts,
  selectedIssue,
  onSelectConcern,
  onCloseIssue,
}: RoutePanelProps) {
  const flaggedSegments = activeRoute
    ? activeRoute.segments.filter((segment) => segment.style !== "normal")
        .length
    : 0;

  return (
    <div className="flex flex-col gap-4">
      {selectedIssue && (
        <SelectedReportCard issue={selectedIssue} onClose={onCloseIssue} />
      )}

      {/* Route controls */}
      <Card className="p-5">
        <div className="flex items-center gap-2.5">
          <span className="flex size-9 items-center justify-center rounded-lg bg-brand-soft text-brand">
            <RouteIcon className="size-4" aria-hidden="true" />
          </span>
          <div>
            <h2 className="text-base font-extrabold tracking-tight text-ink">
              Plan a demo route
            </h2>
            <p className="text-xs text-muted">
              Pick two areas to see an illustrative route.
            </p>
          </div>
        </div>

        <div className="mt-4 flex flex-col gap-3.5">
          <Field label="Starting Location" htmlFor="route-start">
            <Select
              id="route-start"
              value={startId}
              onChange={(event) =>
                onStartChange(event.target.value as RoutePlaceId)
              }
            >
              {ROUTE_PLACES.map((place) => (
                <option
                  key={place.id}
                  value={place.id}
                  disabled={place.id === endId}
                >
                  {place.label}
                </option>
              ))}
            </Select>
          </Field>
          <Field label="Destination" htmlFor="route-end">
            <Select
              id="route-end"
              value={endId}
              onChange={(event) =>
                onEndChange(event.target.value as RoutePlaceId)
              }
            >
              {ROUTE_PLACES.map((place) => (
                <option
                  key={place.id}
                  value={place.id}
                  disabled={place.id === startId}
                >
                  {place.label}
                </option>
              ))}
            </Select>
          </Field>

          {routeError && (
            <p role="alert" className="text-xs font-medium text-danger">
              {routeError}
            </p>
          )}

          <Button
            onClick={onShowRoute}
            className="w-full"
            rightIcon={<ArrowRight className="size-4" aria-hidden="true" />}
          >
            Show Route
          </Button>

          <p className="text-[11px] leading-relaxed text-muted">
            The starting location and destination must be different.
          </p>
        </div>
      </Card>

      {/* Route summary */}
      {activeRoute ? (
        <Card className="p-5">
          <div className="flex items-center justify-between gap-2">
            <h2 className="text-base font-extrabold tracking-tight text-ink">
              Route summary
            </h2>
            <Badge variant="accent">Demo route</Badge>
          </div>

          <div className="mt-3 flex flex-wrap items-center gap-x-2 gap-y-1.5 text-sm font-bold text-ink">
            <span className="flex size-6 shrink-0 items-center justify-center rounded-full bg-accent text-[11px] font-extrabold text-brand-deep">
              A
            </span>
            <span>{activeRoute.start.label}</span>
            <ArrowRight
              className="size-4 shrink-0 text-muted"
              aria-hidden="true"
            />
            <span className="flex size-6 shrink-0 items-center justify-center rounded-full bg-brand text-[11px] font-extrabold text-white">
              B
            </span>
            <span>{activeRoute.end.label}</span>
          </div>

          <p className="mt-2.5 text-sm leading-relaxed text-muted">
            {activeRoute.summary}
          </p>

          <dl className="mt-4 grid grid-cols-3 gap-2 rounded-2xl border border-line bg-ivory/50 p-3 text-center">
            <div>
              <dt className="text-[10px] font-semibold uppercase tracking-wide text-muted">
                Approx. distance
              </dt>
              <dd className="mt-0.5 text-sm font-extrabold text-ink">
                {activeRoute.distanceKm} km
              </dd>
            </div>
            <div>
              <dt className="text-[10px] font-semibold uppercase tracking-wide text-muted">
                Flagged segments
              </dt>
              <dd className="mt-0.5 text-sm font-extrabold text-ink">
                {flaggedSegments} of 3
              </dd>
            </div>
            <div>
              <dt className="text-[10px] font-semibold uppercase tracking-wide text-muted">
                Concerns nearby
              </dt>
              <dd className="mt-0.5 text-sm font-extrabold text-ink">
                {routeConcerns.length}
              </dd>
            </div>
          </dl>

          <div className="mt-4">
            <h3 className="text-xs font-bold uppercase tracking-[0.14em] text-brand/70">
              Accessibility concerns near this route
            </h3>
            {routeConcerns.length > 0 ? (
              <ul className="mt-2.5 flex flex-col gap-2">
                {routeConcerns.map((issue) => {
                  const category = getAccessCategory(issue.category);
                  const Icon = category.icon;
                  return (
                    <li key={issue.id}>
                      <button
                        type="button"
                        onClick={() => onSelectConcern(issue)}
                        aria-label={`Show accessibility report: ${issue.title}`}
                        className="group flex w-full items-start gap-3 rounded-xl border border-line bg-surface p-3 text-left transition-all duration-200 hover:border-brand/35 hover:shadow-card"
                      >
                        <span
                          className="flex size-9 shrink-0 items-center justify-center rounded-lg"
                          style={{
                            backgroundColor: `${category.color}1a`,
                            color: category.color,
                          }}
                        >
                          <Icon className="size-4" aria-hidden="true" />
                        </span>
                        <span className="min-w-0 flex-1">
                          <span className="block text-[13px] font-bold leading-snug text-ink transition-colors group-hover:text-brand">
                            {issue.title}
                          </span>
                          <span className="mt-0.5 block text-xs text-muted">
                            {category.label} · {issue.area}
                          </span>
                        </span>
                        <ChevronRight
                          className="mt-1 size-4 shrink-0 text-muted/60 transition-transform group-hover:translate-x-0.5 group-hover:text-brand"
                          aria-hidden="true"
                        />
                      </button>
                    </li>
                  );
                })}
              </ul>
            ) : (
              <p className="mt-2 rounded-xl border border-dashed border-line-strong bg-ivory/40 px-3.5 py-3 text-xs leading-relaxed text-muted">
                {categoryFilter === "all"
                  ? "No accessibility reports are marked near this route in the demo data."
                  : "No reports of the selected type are marked near this route. Choose another type or show all reports."}
              </p>
            )}
          </div>

          <div className="mt-4 flex items-start gap-2.5 rounded-xl border border-warning/20 bg-warning-soft/60 p-3.5 text-[11px] leading-relaxed text-warning">
            <TriangleAlert
              className="mt-0.5 size-3.5 shrink-0"
              aria-hidden="true"
            />
            <p>
              <span className="font-bold">Illustrative only.</span> This route
              uses demo data. It is not a verified safe route and not
              turn-by-turn navigation.
            </p>
          </div>
        </Card>
      ) : (
        <Card className="flex flex-col items-center px-5 py-8 text-center">
          <span className="flex size-11 items-center justify-center rounded-xl bg-ivory text-muted">
            <RouteIcon className="size-5" aria-hidden="true" />
          </span>
          <p className="mt-3 text-sm font-bold text-ink">
            No route shown yet
          </p>
          <p className="mt-1 max-w-xs text-xs leading-relaxed text-muted">
            Choose a starting location and a destination, then select Show
            Route to see an illustrative route and the concerns near it.
          </p>
        </Card>
      )}

      {/* Accessibility categories */}
      <Card className="p-5">
        <div className="flex items-start justify-between gap-3">
          <div>
            <h2 className="text-base font-extrabold tracking-tight text-ink">
              Accessibility issue types
            </h2>
            <p className="mt-0.5 text-xs leading-relaxed text-muted">
              Filter the demo reports shown on the map.
            </p>
          </div>
          {categoryFilter !== "all" && (
            <button
              type="button"
              onClick={() => onCategoryChange("all")}
              className="shrink-0 rounded-lg px-2 py-1 text-xs font-bold text-brand transition-colors hover:bg-brand-soft"
            >
              Show all
            </button>
          )}
        </div>

        <ul className="mt-3.5 flex flex-col gap-1.5">
          <li>
            <button
              type="button"
              aria-pressed={categoryFilter === "all"}
              onClick={() => onCategoryChange("all")}
              className={cn(
                "flex w-full items-center justify-between gap-2 rounded-xl border px-3 py-2 text-left text-[13px] font-bold transition-colors",
                categoryFilter === "all"
                  ? "border-brand bg-brand-soft/70 text-brand ring-1 ring-brand/20"
                  : "border-transparent text-ink/80 hover:bg-ivory"
              )}
            >
              <span className="flex items-center gap-2.5">
                <span className="flex size-7 items-center justify-center rounded-lg bg-brand text-accent">
                  {categoryFilter === "all" ? (
                    <Check className="size-3.5" strokeWidth={3} aria-hidden="true" />
                  ) : (
                    <RouteIcon className="size-3.5" aria-hidden="true" />
                  )}
                </span>
                All accessibility reports
              </span>
              <span className="text-xs font-semibold text-muted">
                {Array.from(categoryCounts.values()).reduce(
                  (sum, value) => sum + value,
                  0
                )}
              </span>
            </button>
          </li>
          {ACCESS_CATEGORIES.map((category) => {
            const Icon = category.icon;
            const active = categoryFilter === category.id;
            return (
              <li key={category.id}>
                <button
                  type="button"
                  aria-pressed={active}
                  onClick={() =>
                    onCategoryChange(active ? "all" : category.id)
                  }
                  className={cn(
                    "flex w-full items-center justify-between gap-2 rounded-xl border px-3 py-2 text-left text-[13px] font-bold transition-colors",
                    active
                      ? "border-brand bg-brand-soft/70 text-brand ring-1 ring-brand/20"
                      : "border-transparent text-ink/80 hover:bg-ivory"
                  )}
                >
                  <span className="flex min-w-0 items-center gap-2.5">
                    <span
                      className="flex size-7 shrink-0 items-center justify-center rounded-lg"
                      style={{
                        backgroundColor: `${category.color}1a`,
                        color: category.color,
                      }}
                    >
                      <Icon className="size-3.5" aria-hidden="true" />
                    </span>
                    <span className="truncate">{category.label}</span>
                  </span>
                  <span className="shrink-0 text-xs font-semibold text-muted">
                    {categoryCounts.get(category.id) ?? 0}
                  </span>
                </button>
              </li>
            );
          })}
        </ul>
      </Card>
    </div>
  );
}
