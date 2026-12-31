"use client";

import dynamic from "next/dynamic";
import { useReducedMotion } from "framer-motion";
import { LoaderCircle } from "lucide-react";
import { useMemo, useRef, useState } from "react";
import { RoutePanel } from "@/components/routes/RoutePanel";
import { Card } from "@/components/ui/Card";
import { JAIPUR_CENTER, JAIPUR_ZOOM } from "@/lib/city-map-data";
import {
  ACCESS_CATEGORIES,
  buildDemoRoute,
  DEMO_ACCESS_ISSUES,
  getAccessCategory,
  getRouteStyle,
  ROUTE_STYLES,
  type AccessCategoryId,
  type AccessIssue,
  type RoutePlaceId,
} from "@/lib/safe-routes-data";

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

export function SafeRoutesExperience() {
  const reduce = useReducedMotion();
  const panelRef = useRef<HTMLDivElement>(null);

  const [startId, setStartId] = useState<RoutePlaceId>("vaishali");
  const [endId, setEndId] = useState<RoutePlaceId>("mansarovar");
  const [routeShown, setRouteShown] = useState(false);
  const [routeNonce, setRouteNonce] = useState(0);
  const [routeError, setRouteError] = useState<string | null>(null);
  const [categoryFilter, setCategoryFilter] = useState<
    "all" | AccessCategoryId
  >("all");
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [focus, setFocus] = useState<{
    lat: number;
    lng: number;
    key: string;
  } | null>(null);

  const activeRoute = useMemo(
    () =>
      routeShown && startId !== endId ? buildDemoRoute(startId, endId) : null,
    [routeShown, startId, endId]
  );

  const visibleIssues = useMemo(
    () =>
      DEMO_ACCESS_ISSUES.filter(
        (issue) =>
          categoryFilter === "all" || issue.category === categoryFilter
      ),
    [categoryFilter]
  );

  const selectedIssue =
    visibleIssues.find((issue) => issue.id === selectedId) ?? null;

  const routeConcerns = useMemo(
    () =>
      activeRoute
        ? activeRoute.concerns.filter(
            (issue) =>
              categoryFilter === "all" || issue.category === categoryFilter
          )
        : [],
    [activeRoute, categoryFilter]
  );

  const categoryCounts = useMemo(() => {
    const counts = new Map<AccessCategoryId, number>();
    DEMO_ACCESS_ISSUES.forEach((issue) => {
      counts.set(issue.category, (counts.get(issue.category) ?? 0) + 1);
    });
    return counts;
  }, []);

  const markers = useMemo(
    () =>
      visibleIssues.map((issue) => {
        const category = getAccessCategory(issue.category);
        return {
          id: issue.id,
          lat: issue.lat,
          lng: issue.lng,
          label: `${issue.title}, ${issue.area}`,
          color: category.color,
          glyph: category.glyph,
          selected: issue.id === selectedId,
        };
      }),
    [visibleIssues, selectedId]
  );

  const lines = useMemo(
    () =>
      activeRoute
        ? activeRoute.segments.map((segment) => {
            const style = getRouteStyle(segment.style);
            return {
              id: `${activeRoute.key}-${segment.id}`,
              points: segment.points,
              color: style.color,
              weight: style.weight,
              dashArray: style.dashArray,
              opacity: 0.95,
            };
          })
        : [],
    [activeRoute]
  );

  const mapPoints = useMemo(
    () =>
      activeRoute
        ? [
            {
              id: "route-start",
              lat: activeRoute.start.lat,
              lng: activeRoute.start.lng,
              label: `Route start: ${activeRoute.start.label}`,
              kind: "endpoint" as const,
              text: "A",
              color: "#c7f36b",
              textColor: "#0c2a23",
            },
            {
              id: "route-end",
              lat: activeRoute.end.lat,
              lng: activeRoute.end.lng,
              label: `Route destination: ${activeRoute.end.label}`,
              kind: "endpoint" as const,
              text: "B",
              color: "#123c32",
              textColor: "#ffffff",
            },
          ]
        : [],
    [activeRoute]
  );

  const fitKey = activeRoute
    ? `${activeRoute.key}-${routeNonce}`
    : undefined;
  const fitPoints = activeRoute?.allPoints;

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

  const handleStartChange = (value: RoutePlaceId) => {
    setStartId(value);
    setRouteError(null);
  };

  const handleEndChange = (value: RoutePlaceId) => {
    setEndId(value);
    setRouteError(null);
  };

  const handleShowRoute = () => {
    if (startId === endId) {
      setRouteError("Starting location and destination must be different.");
      return;
    }
    setRouteError(null);
    setRouteShown(true);
    setRouteNonce((value) => value + 1);
  };

  const handleSelectConcern = (issue: AccessIssue) => {
    setSelectedId(issue.id);
    setFocus({
      lat: issue.lat,
      lng: issue.lng,
      key: `concern-${issue.id}-${Date.now()}`,
    });
    scrollPanelIntoView();
  };

  const handleMarkerSelect = (id: string) => {
    setSelectedId(id);
    setFocus(null);
    scrollPanelIntoView();
  };

  const closeIssue = () => {
    setSelectedId(null);
    setFocus(null);
  };

  return (
    <div className="grid items-start gap-6 xl:grid-cols-[minmax(0,1fr)_390px]">
      {/* Map column */}
      <div className="flex min-w-0 flex-col gap-4 xl:sticky xl:top-24">
        <Card className="overflow-hidden">
          <div className="relative h-[380px] w-full sm:h-[480px] xl:h-[600px]">
            <CityMapCanvas
              markers={markers}
              lines={lines}
              points={mapPoints}
              center={JAIPUR_CENTER}
              zoom={JAIPUR_ZOOM}
              fitKey={fitKey}
              fitPoints={fitPoints}
              focus={focus}
              onMarkerSelect={handleMarkerSelect}
              ariaLabel="Illustrative demo map of accessibility reports and routes around Jaipur"
            />
            {!activeRoute && (
              <div className="pointer-events-none absolute inset-x-4 top-4 z-[500] mx-auto hidden max-w-md rounded-xl border border-line bg-surface/95 px-4 py-2.5 text-center text-xs font-semibold text-ink shadow-card sm:block">
                Demo map of accessibility reports. Choose two areas and select
                Show Route to see an illustrative route.
              </div>
            )}
          </div>

          {/* Legend */}
          <div className="flex flex-col gap-2.5 border-t border-line px-4 py-3.5 sm:px-5">
            <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
              <span className="text-[11px] font-bold uppercase tracking-[0.12em] text-muted">
                Route legend
              </span>
              {ROUTE_STYLES.map((style) => (
                <span
                  key={style.id}
                  className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-ink/75"
                >
                  <svg
                    width="30"
                    height="8"
                    viewBox="0 0 30 8"
                    aria-hidden="true"
                    className="shrink-0"
                  >
                    <line
                      x1="3"
                      y1="4"
                      x2="27"
                      y2="4"
                      stroke={style.color}
                      strokeWidth="3.5"
                      strokeLinecap="round"
                      strokeDasharray={style.dashArray}
                    />
                  </svg>
                  {style.label}
                </span>
              ))}
              <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-ink/75">
                <span
                  aria-hidden="true"
                  className="flex size-4 items-center justify-center rounded-full bg-accent text-[9px] font-extrabold text-brand-deep"
                >
                  A
                </span>
                <span
                  aria-hidden="true"
                  className="flex size-4 items-center justify-center rounded-full bg-brand text-[9px] font-extrabold text-white"
                >
                  B
                </span>
                Route start and end
              </span>
            </div>

            <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
              <span className="text-[11px] font-bold uppercase tracking-[0.12em] text-muted">
                Reports
              </span>
              {ACCESS_CATEGORIES.map((category) => {
                const Icon = category.icon;
                return (
                  <span
                    key={category.id}
                    className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-ink/75"
                  >
                    <span
                      aria-hidden="true"
                      className="flex size-[18px] items-center justify-center rounded-full"
                      style={{ backgroundColor: category.color }}
                    >
                      <Icon className="size-3 text-white" />
                    </span>
                    {category.label}
                  </span>
                );
              })}
            </div>

            <p className="text-[11px] leading-relaxed text-muted">
              Illustrative demo data for Jaipur. These routes are not verified
              safe routes and not live navigation. Map data © OpenStreetMap
              contributors.
            </p>
          </div>
        </Card>
      </div>

      {/* Info panel */}
      <aside
        ref={panelRef}
        className="scroll-mt-24"
        aria-label="Route planning and accessibility reports"
      >
        <RoutePanel
          startId={startId}
          endId={endId}
          onStartChange={handleStartChange}
          onEndChange={handleEndChange}
          onShowRoute={handleShowRoute}
          routeError={routeError}
          activeRoute={activeRoute}
          routeConcerns={routeConcerns}
          categoryFilter={categoryFilter}
          onCategoryChange={setCategoryFilter}
          categoryCounts={categoryCounts}
          selectedIssue={selectedIssue}
          onSelectConcern={handleSelectConcern}
          onCloseIssue={closeIssue}
        />
      </aside>
    </div>
  );
}
