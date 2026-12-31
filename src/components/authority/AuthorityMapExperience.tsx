"use client";

import dynamic from "next/dynamic";
import {
  ArrowLeft,
  Ellipsis,
  Info,
  LoaderCircle,
  MapPin,
  MapPinOff,
  RotateCcw,
  SlidersHorizontal,
} from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";
import { AuthorityComplaintDetail } from "@/components/authority/AuthorityComplaintDetail";
import { useAuthorityComplaints } from "@/components/authority/useAuthorityComplaints";
import { MapStatusBadge, SeverityBadge } from "@/components/map/CivicBadges";
import { Badge } from "@/components/ui/Badge";
import { Button, ButtonLink } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Field, Select } from "@/components/ui/FormField";
import {
  getCategoryOptions,
  sortAuthorityComplaints,
  type AuthorityComplaint,
  type AuthorityStatusId,
} from "@/lib/authority-data";
import {
  JAIPUR_CENTER,
  JAIPUR_ZOOM,
  MAP_CATEGORIES,
  MAP_STATUSES,
  getMapCategory,
  type MapStatusId,
} from "@/lib/city-map-data";
import { ISSUE_CATEGORIES, ISSUE_SEVERITIES, type SeverityId } from "@/lib/report-issue";

const CityMapCanvas = dynamic(
  () => import("@/components/map/CityMapCanvas"),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-full w-full flex-col items-center justify-center gap-3 bg-ivory">
        <LoaderCircle
          className="size-6 animate-spin text-brand"
          aria-hidden="true"
        />
        <p className="text-xs font-semibold text-muted">Loading map…</p>
      </div>
    ),
  }
);

/** Marker corner dot colour by authority status. */
const STATUS_DOT: Record<AuthorityStatusId, string> = {
  reported: "#77817a",
  assigned: "#1d4ed8",
  in_progress: "#123c32",
  resolved: "#1c7a4b",
};

/** Marker outer ring colour by severity. */
const SEVERITY_RING: Record<SeverityId, string> = {
  low: "#1c7a4b",
  medium: "#a15c07",
  high: "#c2410c",
  critical: "#b42318",
};

type StatusFilter = "all" | MapStatusId;
type SeverityFilter = "all" | SeverityId;
type CategoryFilter = "all" | string;

export function AuthorityMapExperience() {
  const { complaints } = useAuthorityComplaints();

  const [status, setStatus] = useState<StatusFilter>("all");
  const [severity, setSeverity] = useState<SeverityFilter>("all");
  const [category, setCategory] = useState<CategoryFilter>("all");
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const deepLinkApplied = useRef(false);

  // Only complaints with coordinates can be placed on the map.
  const mapped = useMemo(
    () =>
      sortAuthorityComplaints(
        complaints.filter((item) => item.coordinates !== null)
      ),
    [complaints]
  );
  const notMappedCount = complaints.length - mapped.length;
  const categoryOptions = useMemo(
    () => getCategoryOptions(complaints),
    [complaints]
  );

  // Open one complaint from a link such as /authority/map?complaint=FMC-2026-00214
  useEffect(() => {
    if (deepLinkApplied.current) return;
    const requested = new URLSearchParams(window.location.search).get(
      "complaint"
    );
    if (!requested) {
      deepLinkApplied.current = true;
      return;
    }
    if (!mapped.some((item) => item.id === requested)) return;
    const timer = window.setTimeout(() => {
      deepLinkApplied.current = true;
      setSelectedId(requested);
    }, 0);
    return () => window.clearTimeout(timer);
  }, [mapped]);

  const filtered = useMemo(() => {
    const categoryLabel =
      category === "all"
        ? null
        : categoryOptions.find((item) => item.id === category)?.label ?? null;
    return mapped.filter((item) => {
      if (status !== "all" && item.status !== status) return false;
      if (severity !== "all" && item.severity !== severity) return false;
      if (categoryLabel !== null && item.categoryLabel !== categoryLabel) {
        return false;
      }
      return true;
    });
  }, [mapped, categoryOptions, status, severity, category]);

  const filtersActive =
    status !== "all" || severity !== "all" || category !== "all";

  const resetFilters = () => {
    setStatus("all");
    setSeverity("all");
    setCategory("all");
  };

  const markers = useMemo(
    () =>
      filtered.map((item) => {
        const cat = getMapCategory(item.categoryId);
        return {
          id: item.id,
          lat: item.coordinates!.lat,
          lng: item.coordinates!.lng,
          label: `${item.title}, ${item.area}`,
          color: cat.color,
          glyph: cat.glyph,
          selected: item.id === selectedId,
          ringColor: SEVERITY_RING[item.severity],
          dotColor: STATUS_DOT[item.status],
        };
      }),
    [filtered, selectedId]
  );

  const selected: AuthorityComplaint | null =
    mapped.find((item) => item.id === selectedId) ?? null;

  const handleMarkerSelect = (id: string) => {
    setSelectedId(id);
  };

  return (
    <div className="grid items-start gap-6 xl:grid-cols-[minmax(0,1fr)_390px]">
      {/* Map column */}
      <div className="flex min-w-0 flex-col gap-4">
        {/* Toolbar */}
        <Card className="p-4 sm:p-5">
          <div className="flex flex-col gap-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <span className="flex size-8 items-center justify-center rounded-lg bg-brand-soft text-brand">
                  <SlidersHorizontal className="size-4" aria-hidden="true" />
                </span>
                <h2 className="text-sm font-bold text-ink">Filter mapped complaints</h2>
                <Badge variant="neutral">{filtered.length} shown</Badge>
              </div>
              <Button
                variant="outline"
                size="sm"
                onClick={resetFilters}
                disabled={!filtersActive}
                leftIcon={<RotateCcw className="size-3.5" aria-hidden="true" />}
              >
                Reset Filters
              </Button>
            </div>

            <div className="grid gap-3 sm:grid-cols-3">
              <Field label="Status" htmlFor="authority-map-filter-status">
                <Select
                  id="authority-map-filter-status"
                  value={status}
                  onChange={(event) =>
                    setStatus(event.target.value as StatusFilter)
                  }
                >
                  <option value="all">All Statuses</option>
                  {MAP_STATUSES.map((item) => (
                    <option key={item.id} value={item.id}>
                      {item.label}
                    </option>
                  ))}
                </Select>
              </Field>
              <Field label="Severity" htmlFor="authority-map-filter-severity">
                <Select
                  id="authority-map-filter-severity"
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
              <Field label="Category" htmlFor="authority-map-filter-category">
                <Select
                  id="authority-map-filter-category"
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
            </div>
          </div>
        </Card>

        {/* Map */}
        <Card className="overflow-hidden">
          <div className="relative h-[380px] w-full sm:h-[480px] xl:h-[560px]">
            <CityMapCanvas
              markers={markers}
              center={JAIPUR_CENTER}
              zoom={JAIPUR_ZOOM}
              onMarkerSelect={handleMarkerSelect}
              ariaLabel="Authority demo map of civic complaints around Jaipur"
            />
            {filtered.length === 0 && (
              <div className="pointer-events-none absolute bottom-8 left-1/2 z-[500] w-max max-w-[90%] -translate-x-1/2 rounded-xl border border-line bg-surface/95 px-4 py-2.5 text-center text-xs font-semibold text-ink shadow-card">
                No mapped complaints match the selected filters. The map still
                works.
              </div>
            )}
          </div>

          {/* Legend */}
          <div className="flex flex-col gap-3 border-t border-line px-4 py-4 sm:px-5">
            <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
              <span className="text-[11px] font-bold uppercase tracking-[0.12em] text-muted">
                Category
              </span>
              {MAP_CATEGORIES.map((item) => {
                const Icon =
                  ISSUE_CATEGORIES.find(
                    (entry) => entry.label === item.label
                  )?.icon ?? Ellipsis;
                return (
                  <span
                    key={item.id}
                    className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-ink/75"
                  >
                    <span
                      aria-hidden="true"
                      className="flex size-[18px] items-center justify-center rounded-full"
                      style={{ backgroundColor: item.color }}
                    >
                      <Icon className="size-3 text-white" />
                    </span>
                    {item.label}
                  </span>
                );
              })}
            </div>

            <div className="flex flex-col gap-2.5 border-t border-line pt-3 lg:flex-row lg:flex-wrap lg:items-center lg:gap-x-6">
              <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
                <span className="text-[11px] font-bold uppercase tracking-[0.12em] text-muted">
                  Severity ring
                </span>
                {ISSUE_SEVERITIES.map((item) => (
                  <span
                    key={item.id}
                    className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-ink/75"
                  >
                    <span
                      aria-hidden="true"
                      className="size-3 rounded-full border-[2.5px] bg-surface"
                      style={{ borderColor: SEVERITY_RING[item.id] }}
                    />
                    {item.label}
                  </span>
                ))}
              </div>
              <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
                <span className="text-[11px] font-bold uppercase tracking-[0.12em] text-muted">
                  Status dot
                </span>
                {MAP_STATUSES.map((item) => (
                  <span
                    key={item.id}
                    className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-ink/75"
                  >
                    <span
                      aria-hidden="true"
                      className="size-2.5 rounded-full border-2 border-white shadow-[0_0_0_1px_rgba(23,34,30,0.15)]"
                      style={{ backgroundColor: STATUS_DOT[item.id] }}
                    />
                    {item.label}
                  </span>
                ))}
              </div>
            </div>

            <p className="text-[11px] leading-relaxed text-muted">
              Marker colour shows the category, the outer ring shows severity
              and the corner dot shows status. A lime ring marks the selected
              complaint. All mapped complaints are fictional demo records or
              reports saved in this browser. Map data © OpenStreetMap
              contributors.
            </p>
          </div>
        </Card>

        {notMappedCount > 0 && (
          <p className="flex items-start gap-2.5 rounded-2xl border border-line bg-surface px-4 py-3 text-xs leading-relaxed text-muted">
            <Info
              className="mt-0.5 size-4 shrink-0 text-brand"
              aria-hidden="true"
            />
            <span>
              {notMappedCount} complaint{notMappedCount === 1 ? "" : "s"}{" "}
              {notMappedCount === 1 ? "has" : "have"} no map coordinates (the
              seeded dashboard demo records and any local report saved without
              a location). {notMappedCount === 1 ? "It is" : "They are"}{" "}
              available in Complaint Management only.
            </span>
          </p>
        )}
      </div>

      {/* Side list */}
      <aside
        aria-label="Mapped complaints list"
        className="scroll-mt-24 xl:sticky xl:top-24"
      >
        <Card className="flex flex-col overflow-hidden">
          <div className="flex items-start justify-between gap-3 border-b border-line p-5">
            <div>
              <h2 className="text-lg font-extrabold tracking-tight text-ink">
                Mapped complaints
              </h2>
              <p className="mt-1 text-sm text-muted">
                {filtered.length} of {mapped.length} demo complaints shown on
                the map.
              </p>
            </div>
            <Badge variant="neutral" className="shrink-0">
              Demo data
            </Badge>
          </div>

          {filtered.length === 0 ? (
            <div className="flex flex-col items-center px-6 py-10 text-center">
              <span className="flex size-12 items-center justify-center rounded-2xl bg-ivory text-muted">
                <MapPinOff className="size-5" aria-hidden="true" />
              </span>
              <p className="mt-3 text-sm font-bold text-ink">
                No complaints match these filters
              </p>
              <p className="mt-1 max-w-xs text-xs leading-relaxed text-muted">
                Try a different status, severity or category to see mapped
                complaints around Jaipur.
              </p>
              {filtersActive && (
                <Button
                  variant="outline"
                  size="sm"
                  className="mt-4"
                  onClick={resetFilters}
                  leftIcon={
                    <RotateCcw className="size-3.5" aria-hidden="true" />
                  }
                >
                  Reset Filters
                </Button>
              )}
            </div>
          ) : (
            <ul className="max-h-[420px] divide-y divide-line overflow-y-auto sm:max-h-[460px] xl:max-h-[520px]">
              {filtered.map((item) => {
                const cat = getMapCategory(item.categoryId);
                const Icon =
                  ISSUE_CATEGORIES.find(
                    (entry) => entry.label === item.categoryLabel
                  )?.icon ?? Ellipsis;
                return (
                  <li key={item.id}>
                    <button
                      type="button"
                      onClick={() => handleMarkerSelect(item.id)}
                      aria-label={`Open complaint ${item.id}: ${item.title}`}
                      aria-pressed={item.id === selectedId}
                      className={`group flex w-full items-start gap-3.5 p-4 text-left transition-colors duration-200 focus-visible:bg-ivory/60 sm:px-5 ${
                        item.id === selectedId
                          ? "bg-accent-soft/50"
                          : "hover:bg-ivory/60"
                      }`}
                    >
                      <span
                        className="flex size-10 shrink-0 items-center justify-center rounded-xl"
                        style={{
                          backgroundColor: `${cat.color}1a`,
                          color: cat.color,
                        }}
                      >
                        <Icon className="size-[18px]" aria-hidden="true" />
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="flex items-start gap-2">
                          <span
                            aria-hidden="true"
                            className="mt-1 size-3 shrink-0 rounded-full border-[2.5px] bg-surface"
                            style={{
                              borderColor: SEVERITY_RING[item.severity],
                            }}
                          />
                          <span className="text-sm font-bold leading-snug text-ink transition-colors group-hover:text-brand">
                            {item.title}
                          </span>
                        </span>
                        <span className="mt-1 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-muted">
                          <span className="inline-flex items-center gap-1">
                            <MapPin className="size-3.5" aria-hidden="true" />
                            {item.area}, Jaipur
                          </span>
                          <span className="font-mono text-[11px]">
                            {item.id}
                          </span>
                        </span>
                        <span className="mt-2 flex flex-wrap items-center gap-1.5">
                          <MapStatusBadge
                            status={item.status}
                            className="px-2 py-0.5 text-[11px]"
                          />
                          <SeverityBadge
                            severity={item.severity}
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

          <div className="border-t border-line bg-ivory/40 p-4">
            <ButtonLink
              href="/authority/complaints"
              variant="outline"
              className="w-full"
              leftIcon={<ArrowLeft className="size-4" aria-hidden="true" />}
            >
              Back to Complaints
            </ButtonLink>
          </div>
        </Card>
      </aside>

      <AuthorityComplaintDetail
        complaint={selected}
        onClose={() => setSelectedId(null)}
        context="map"
      />
    </div>
  );
}
