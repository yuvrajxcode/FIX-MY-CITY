"use client";

import dynamic from "next/dynamic";
import { useReducedMotion } from "framer-motion";
import {
  CircleAlert,
  CircleCheck,
  Ellipsis,
  LoaderCircle,
  LocateFixed,
  RotateCcw,
  SlidersHorizontal,
  X,
} from "lucide-react";
import { useEffect, useMemo, useRef, useState, useSyncExternalStore } from "react";
import {
  IssueDetailsPanel,
  NearbyIssuesList,
} from "@/components/map/CityMapPanel";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Field, Select } from "@/components/ui/FormField";
import {
  DEMO_MAP_ISSUES,
  getMapCategory,
  JAIPUR_CENTER,
  JAIPUR_ZOOM,
  MAP_CATEGORIES,
  MAP_SEVERITIES,
  MAP_STATUSES,
  storedComplaintToMapIssue,
  type MapCategoryId,
  type MapIssue,
  type MapStatusId,
} from "@/lib/city-map-data";
import {
  getComplaints,
  getServerComplaints,
  subscribeComplaints,
  type GeoState,
  type SeverityId,
} from "@/lib/report-issue";
import { ISSUE_CATEGORIES } from "@/lib/report-issue";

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

function mapGeoError(code: number): string {
  if (code === 1) {
    return "Location permission was denied. You can still browse the map and demo issues normally.";
  }
  if (code === 2) {
    return "Your location is not available right now. You can still browse the map normally.";
  }
  if (code === 3) {
    return "The location request timed out. Try again, or keep browsing the map.";
  }
  return "We could not get your location. You can still browse the map normally.";
}

export function CityMapExperience() {
  const reduce = useReducedMotion();
  const panelRef = useRef<HTMLDivElement>(null);

  const [category, setCategory] = useState<"all" | MapCategoryId>("all");
  const [status, setStatus] = useState<"all" | MapStatusId>("all");
  const [severity, setSeverity] = useState<"all" | SeverityId>("all");
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [focus, setFocus] = useState<{
    lat: number;
    lng: number;
    key: string;
  } | null>(null);
  const [geo, setGeo] = useState<GeoState>({ status: "idle" });

  // Demo complaints saved from the report form in this browser (Task 04).
  const localRecords = useSyncExternalStore(
    subscribeComplaints,
    getComplaints,
    getServerComplaints
  );

  const allIssues = useMemo<MapIssue[]>(() => {
    const demoIds = new Set(DEMO_MAP_ISSUES.map((issue) => issue.id));
    const locals = localRecords
      .filter((record) => !demoIds.has(record.id))
      .map(storedComplaintToMapIssue)
      .filter((issue): issue is MapIssue => issue !== null);
    return [...locals, ...DEMO_MAP_ISSUES];
  }, [localRecords]);

  // Open one issue from a link such as /dashboard/map?issue=FMC-2026-00214
  // (used by the community page's "View on City Map"). Runs after mount so
  // the page hydrates as usual.
  const deepLinkApplied = useRef(false);
  useEffect(() => {
    if (deepLinkApplied.current) return;
    const requested = new URLSearchParams(window.location.search).get("issue");
    if (!requested) {
      deepLinkApplied.current = true;
      return;
    }
    // Local complaints arrive after hydration; wait until the issue is known.
    const target = allIssues.find((issue) => issue.id === requested);
    if (!target) return;
    const timer = window.setTimeout(() => {
      deepLinkApplied.current = true;
      setSelectedId(target.id);
      setFocus({
        lat: target.lat,
        lng: target.lng,
        key: `link-${target.id}`,
      });
    }, 0);
    return () => window.clearTimeout(timer);
  }, [allIssues]);

  const visibleIssues = useMemo(
    () =>
      allIssues.filter(
        (issue) =>
          (category === "all" || issue.category === category) &&
          (status === "all" || issue.status === status) &&
          (severity === "all" || issue.severity === severity)
      ),
    [allIssues, category, status, severity]
  );

  const selectedIssue =
    visibleIssues.find((issue) => issue.id === selectedId) ?? null;
  const filtersActive =
    category !== "all" || status !== "all" || severity !== "all";

  const markers = useMemo(
    () =>
      visibleIssues.map((issue) => {
        const cat = getMapCategory(issue.category);
        return {
          id: issue.id,
          lat: issue.lat,
          lng: issue.lng,
          label: `${issue.title}, ${issue.area}`,
          color: cat.color,
          glyph: cat.glyph,
          selected: issue.id === selectedId,
        };
      }),
    [visibleIssues, selectedId]
  );

  const mapPoints = useMemo(
    () =>
      geo.status === "success"
        ? [
            {
              id: "user-location",
              lat: geo.coords.lat,
              lng: geo.coords.lng,
              label: "Your current location",
              kind: "user" as const,
            },
          ]
        : [],
    [geo]
  );

  const clearSelection = () => {
    setSelectedId(null);
    setFocus(null);
  };

  const changeCategory = (value: string) => {
    setCategory(value as "all" | MapCategoryId);
    clearSelection();
  };

  const changeStatus = (value: string) => {
    setStatus(value as "all" | MapStatusId);
    clearSelection();
  };

  const changeSeverity = (value: string) => {
    setSeverity(value as "all" | SeverityId);
    clearSelection();
  };

  const resetFilters = () => {
    setCategory("all");
    setStatus("all");
    setSeverity("all");
    clearSelection();
  };

  const scrollPanelIntoView = () => {
    if (
      typeof window !== "undefined" &&
      window.matchMedia("(max-width: 1279px)").matches
    ) {
      window.setTimeout(() => {
        panelRef.current?.scrollIntoView({
          behavior: reduce ? "auto" : "smooth",
          block: "start",
        });
      }, 60);
    }
  };

  const handleListSelect = (issue: MapIssue) => {
    setSelectedId(issue.id);
    setFocus({
      lat: issue.lat,
      lng: issue.lng,
      key: `list-${issue.id}-${Date.now()}`,
    });
    scrollPanelIntoView();
  };

  const handleMarkerSelect = (id: string) => {
    setSelectedId(id);
    setFocus(null);
    scrollPanelIntoView();
  };

  const findLocation = () => {
    if (typeof navigator === "undefined" || !("geolocation" in navigator)) {
      setGeo({
        status: "error",
        message:
          "This browser does not support location access. The map still works normally.",
      });
      return;
    }

    setGeo({ status: "loading" });
    navigator.geolocation.getCurrentPosition(
      (position) => {
        const coords = {
          lat: position.coords.latitude,
          lng: position.coords.longitude,
          accuracy: position.coords.accuracy,
        };
        setGeo({ status: "success", coords });
        setFocus({
          lat: coords.lat,
          lng: coords.lng,
          key: `geo-${coords.lat}-${coords.lng}-${Date.now()}`,
        });
      },
      (error) => {
        setGeo({ status: "error", message: mapGeoError(error.code) });
      },
      { enableHighAccuracy: true, timeout: 10000, maximumAge: 60000 }
    );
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
                <h2 className="text-sm font-bold text-ink">Filter issues</h2>
                <Badge variant="neutral">{visibleIssues.length} shown</Badge>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                <Button
                  variant="secondary"
                  size="sm"
                  onClick={findLocation}
                  disabled={geo.status === "loading"}
                  leftIcon={
                    geo.status === "loading" ? (
                      <LoaderCircle
                        className="size-4 animate-spin"
                        aria-hidden="true"
                      />
                    ) : (
                      <LocateFixed className="size-4" aria-hidden="true" />
                    )
                  }
                >
                  {geo.status === "loading"
                    ? "Finding location…"
                    : "Find My Location"}
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={resetFilters}
                  disabled={!filtersActive}
                  leftIcon={
                    <RotateCcw className="size-3.5" aria-hidden="true" />
                  }
                >
                  Reset Filters
                </Button>
              </div>
            </div>

            <div className="grid gap-3 sm:grid-cols-3">
              <Field label="Category" htmlFor="map-filter-category">
                <Select
                  id="map-filter-category"
                  value={category}
                  onChange={(event) => changeCategory(event.target.value)}
                >
                  <option value="all">All Categories</option>
                  {MAP_CATEGORIES.map((item) => (
                    <option key={item.id} value={item.id}>
                      {item.label}
                    </option>
                  ))}
                </Select>
              </Field>
              <Field label="Status" htmlFor="map-filter-status">
                <Select
                  id="map-filter-status"
                  value={status}
                  onChange={(event) => changeStatus(event.target.value)}
                >
                  <option value="all">All Statuses</option>
                  {MAP_STATUSES.map((item) => (
                    <option key={item.id} value={item.id}>
                      {item.label}
                    </option>
                  ))}
                </Select>
              </Field>
              <Field label="Severity" htmlFor="map-filter-severity">
                <Select
                  id="map-filter-severity"
                  value={severity}
                  onChange={(event) => changeSeverity(event.target.value)}
                >
                  <option value="all">All</option>
                  {MAP_SEVERITIES.map((item) => (
                    <option key={item.id} value={item.id}>
                      {item.label}
                    </option>
                  ))}
                </Select>
              </Field>
            </div>
          </div>
        </Card>

        {/* Geolocation status */}
        {geo.status === "loading" && (
          <div
            role="status"
            aria-live="polite"
            className="flex items-start gap-3 rounded-2xl border border-line bg-surface p-4"
          >
            <LoaderCircle
              className="mt-0.5 size-4.5 shrink-0 animate-spin text-brand"
              aria-hidden="true"
            />
            <div>
              <p className="text-sm font-semibold text-ink">
                Getting your current location…
              </p>
              <p className="mt-0.5 text-xs leading-relaxed text-muted">
                Allow location access in your browser when it asks. The map
                keeps working while it loads.
              </p>
            </div>
          </div>
        )}

        {geo.status === "error" && (
          <div
            role="alert"
            className="flex items-start gap-3 rounded-2xl border border-danger/20 bg-danger-soft p-4"
          >
            <CircleAlert
              className="mt-0.5 size-4.5 shrink-0 text-danger"
              aria-hidden="true"
            />
            <div>
              <p className="text-sm font-semibold text-danger">
                Location not available
              </p>
              <p className="mt-0.5 text-xs leading-relaxed text-danger/90">
                {geo.message}
              </p>
            </div>
          </div>
        )}

        {geo.status === "success" && (
          <div
            role="status"
            className="flex flex-wrap items-start justify-between gap-3 rounded-2xl border border-success/20 bg-success-soft/60 p-4"
          >
            <div className="flex items-start gap-2.5">
              <CircleCheck
                className="mt-0.5 size-4.5 shrink-0 text-success"
                aria-hidden="true"
              />
              <div>
                <p className="text-sm font-semibold text-ink">
                  Location found
                </p>
                <p className="mt-0.5 font-mono text-xs text-muted">
                  Lat {geo.coords.lat.toFixed(5)}, Lng{" "}
                  {geo.coords.lng.toFixed(5)}
                </p>
                <p className="mt-1 text-[11px] leading-relaxed text-muted">
                  The map is centered on the coordinates shared by your
                  browser. This is not a verified address.
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setGeo({ status: "idle" })}
              className="inline-flex items-center gap-1 rounded-lg px-2 py-1 text-xs font-semibold text-muted transition-colors hover:bg-surface hover:text-ink"
            >
              <X className="size-3.5" aria-hidden="true" />
              Clear
            </button>
          </div>
        )}

        {/* Map */}
        <Card className="overflow-hidden">
          <div className="relative h-[380px] w-full sm:h-[480px] xl:h-[560px]">
            <CityMapCanvas
              markers={markers}
              points={mapPoints}
              center={JAIPUR_CENTER}
              zoom={JAIPUR_ZOOM}
              focus={focus}
              onMarkerSelect={handleMarkerSelect}
              ariaLabel="Interactive demo map of civic issues around Jaipur"
            />
            {visibleIssues.length === 0 && (
              <div className="pointer-events-none absolute bottom-8 left-1/2 z-[500] w-max max-w-[90%] -translate-x-1/2 rounded-xl border border-line bg-surface/95 px-4 py-2.5 text-center text-xs font-semibold text-ink shadow-card">
                No demo issues match the selected filters. The map still
                works.
              </div>
            )}
          </div>

          {/* Legend */}
          <div className="flex flex-col gap-2.5 border-t border-line px-4 py-3.5 sm:px-5">
            <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
              <span className="text-[11px] font-bold uppercase tracking-[0.12em] text-muted">
                Legend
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
              {geo.status === "success" && (
                <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-ink/75">
                  <span
                    aria-hidden="true"
                    className="size-3 rounded-full border-2 border-brand bg-accent"
                  />
                  Your location
                </span>
              )}
            </div>
            <p className="text-[11px] leading-relaxed text-muted">
              Markers show fictional demo issues around Jaipur. A lime ring
              marks the selected issue. Map data © OpenStreetMap contributors.
            </p>
          </div>
        </Card>
      </div>

      {/* Side panel */}
      <aside
        ref={panelRef}
        className="scroll-mt-24 xl:sticky xl:top-24"
        aria-label={
          selectedIssue ? "Selected issue details" : "Nearby issues list"
        }
      >
        {selectedIssue ? (
          <IssueDetailsPanel
            issue={selectedIssue}
            onBack={clearSelection}
          />
        ) : (
          <NearbyIssuesList
            issues={visibleIssues}
            totalCount={allIssues.length}
            filtersActive={filtersActive}
            onSelect={handleListSelect}
            onResetFilters={resetFilters}
          />
        )}
      </aside>
    </div>
  );
}
