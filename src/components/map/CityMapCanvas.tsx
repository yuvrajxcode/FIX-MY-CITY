"use client";

import L from "leaflet";
import { CloudOff } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import {
  MapContainer,
  Marker,
  Polyline,
  TileLayer,
  useMap,
} from "react-leaflet";

/**
 * Shared interactive Leaflet canvas used by the city map and the
 * accessible routes page. Loaded only on the client with next/dynamic
 * (ssr: false) so Leaflet never runs during server rendering.
 */

export type MapMarkerData = {
  id: string;
  lat: number;
  lng: number;
  /** Accessible name for the marker. */
  label: string;
  color: string;
  /** Small white glyph drawn inside the map marker. */
  glyph: string;
  selected: boolean;
  /** Optional outer ring colour (used by the authority map for severity). */
  ringColor?: string;
  /** Optional bottom-right dot colour (used by the authority map for status). */
  dotColor?: string;
};

export type MapLineData = {
  id: string;
  points: [number, number][];
  color: string;
  weight: number;
  dashArray?: string;
  opacity?: number;
};

export type MapPointData = {
  id: string;
  lat: number;
  lng: number;
  label: string;
  kind: "endpoint" | "user";
  text?: string;
  color?: string;
  textColor?: string;
};

type CityMapCanvasProps = {
  markers: MapMarkerData[];
  lines?: MapLineData[];
  points?: MapPointData[];
  center: [number, number];
  zoom: number;
  /** Refit the map to `fitPoints` whenever this key changes. */
  fitKey?: string;
  fitPoints?: [number, number][];
  /** Fly to this point whenever its key changes. */
  focus?: { lat: number; lng: number; key: string } | null;
  onMarkerSelect: (id: string) => void;
  ariaLabel: string;
};

/* ---------- Custom marker icons ---------- */

const issueIconCache = new Map<string, L.DivIcon>();

function getIssueIcon(marker: MapMarkerData): L.DivIcon {
  const key = `${marker.color}|${marker.glyph}|${marker.selected ? "selected" : "default"}|${marker.ringColor ?? ""}|${marker.dotColor ?? ""}`;
  const cached = issueIconCache.get(key);
  if (cached) return cached;

  const ring = marker.selected
    ? `0 0 0 3px #c7f36b, 0 0 0 ${marker.ringColor ? "5.5px" : "5px"} ${marker.ringColor ?? "#123c32"}`
    : marker.ringColor
      ? `0 0 0 2.5px ${marker.ringColor}`
      : "";
  const drop = marker.selected
    ? "0 10px 22px rgba(12,42,35,0.45)"
    : "0 6px 16px rgba(12,42,35,0.35)";
  const shadow = ring ? `${ring}, ${drop}` : drop;
  const transform = marker.selected ? "scale(1.14)" : "none";
  const dot = marker.dotColor
    ? `<span style="position:absolute;right:-2px;bottom:-2px;box-sizing:content-box;width:11px;height:11px;border-radius:50%;background:${marker.dotColor};border:2px solid #ffffff;box-shadow:0 1px 3px rgba(12,42,35,0.35);"></span>`
    : "";

  const icon = L.divIcon({
    className: "",
    html: `<div style="position:relative;width:34px;height:34px;"><div style="display:flex;align-items:center;justify-content:center;width:34px;height:34px;border-radius:50%;background:${marker.color};border:2.5px solid #ffffff;box-shadow:${shadow};transform:${transform};transition:box-shadow 0.15s ease, transform 0.15s ease;"><svg width="17" height="17" viewBox="0 0 16 16" fill="none" stroke="#ffffff" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${marker.glyph}</svg></div>${dot}</div>`,
    iconSize: [34, 34],
    iconAnchor: [17, 17],
  });
  issueIconCache.set(key, icon);
  return icon;
}

const pointIconCache = new Map<string, L.DivIcon>();

function getEndpointIcon(
  text: string,
  color: string,
  textColor: string
): L.DivIcon {
  const key = `${text}|${color}|${textColor}`;
  const cached = pointIconCache.get(key);
  if (cached) return cached;

  const icon = L.divIcon({
    className: "",
    html: `<div style="display:flex;align-items:center;justify-content:center;width:30px;height:30px;border-radius:50%;background:${color};color:${textColor};border:2.5px solid #ffffff;box-shadow:0 6px 16px rgba(12,42,35,0.4);font-size:12px;font-weight:800;line-height:1;">${text}</div>`,
    iconSize: [30, 30],
    iconAnchor: [15, 15],
  });
  pointIconCache.set(key, icon);
  return icon;
}

let userIcon: L.DivIcon | null = null;

function getUserIcon(): L.DivIcon {
  if (userIcon) return userIcon;
  userIcon = L.divIcon({
    className: "",
    html: '<div style="position:relative;width:22px;height:22px;"><span style="position:absolute;inset:0;border-radius:50%;background:#c7f36b;border:3px solid #123c32;box-shadow:0 0 0 8px rgba(199,243,107,0.35);"></span><span style="position:absolute;top:27px;left:50%;transform:translateX(-50%);white-space:nowrap;border-radius:9999px;background:#123c32;color:#ffffff;font-size:10px;font-weight:700;padding:2px 6px;line-height:1.2;">You</span></div>',
    iconSize: [22, 22],
    iconAnchor: [11, 11],
  });
  return userIcon;
}

/* ---------- Map behaviour ---------- */

function MapEffects({
  fitKey,
  fitPoints,
  focus,
}: {
  fitKey?: string;
  fitPoints?: [number, number][];
  focus?: { lat: number; lng: number; key: string } | null;
}) {
  const map = useMap();
  const lastFit = useRef<string | null>(null);
  const lastFocus = useRef<string | null>(null);

  // Keep Leaflet in sync with container size changes (mobile, resizing).
  useEffect(() => {
    const container = map.getContainer();
    const observer = new ResizeObserver(() => map.invalidateSize());
    observer.observe(container);
    map.invalidateSize();
    return () => observer.disconnect();
  }, [map]);

  useEffect(() => {
    if (!fitKey || !fitPoints || fitPoints.length === 0) return;
    if (lastFit.current === fitKey) return;
    lastFit.current = fitKey;
    map.fitBounds(L.latLngBounds(fitPoints), {
      padding: [42, 42],
      maxZoom: 15,
    });
  }, [map, fitKey, fitPoints]);

  useEffect(() => {
    if (!focus || lastFocus.current === focus.key) return;
    lastFocus.current = focus.key;
    map.flyTo([focus.lat, focus.lng], Math.max(map.getZoom(), 14), {
      duration: 0.6,
    });
  }, [map, focus]);

  return null;
}

export default function CityMapCanvas({
  markers,
  lines = [],
  points = [],
  center,
  zoom,
  fitKey,
  fitPoints,
  focus,
  onMarkerSelect,
  ariaLabel,
}: CityMapCanvasProps) {
  const tileStats = useRef({ loaded: 0, failed: 0 });
  const [tileProblem, setTileProblem] = useState(false);

  return (
    <div
      role="region"
      aria-label={ariaLabel}
      className="relative h-full w-full [&_.leaflet-container]:h-full [&_.leaflet-container]:w-full [&_.leaflet-container]:bg-[#eef1ea] [&_.leaflet-container]:font-sans [&_.leaflet-container]:text-ink [&_.leaflet-container_a]:text-brand [&_.leaflet-control-zoom]:overflow-hidden [&_.leaflet-control-zoom]:rounded-xl [&_.leaflet-control-zoom]:border [&_.leaflet-control-zoom]:border-line [&_.leaflet-control-zoom]:shadow-card [&_.leaflet-control-zoom_a]:border-line [&_.leaflet-control-zoom_a]:bg-surface [&_.leaflet-control-zoom_a]:text-brand [&_.leaflet-control-zoom_a:hover]:bg-ivory [&_.leaflet-control-attribution]:bg-white/85 [&_.leaflet-control-attribution]:px-2 [&_.leaflet-control-attribution]:text-[10px] [&_.leaflet-control-attribution]:text-muted"
    >
      <MapContainer
        center={center}
        zoom={zoom}
        minZoom={10}
        maxZoom={18}
        scrollWheelZoom
        className="h-full w-full"
      >
        <TileLayer
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          eventHandlers={{
            load: () => {
              tileStats.current.loaded += 1;
              setTileProblem(false);
            },
            tileerror: () => {
              tileStats.current.failed += 1;
              if (
                tileStats.current.loaded === 0 &&
                tileStats.current.failed >= 4
              ) {
                setTileProblem(true);
              }
            },
          }}
        />

        <MapEffects fitKey={fitKey} fitPoints={fitPoints} focus={focus} />

        {lines.map((line) => (
          <Polyline
            key={line.id}
            positions={line.points}
            pathOptions={{
              color: line.color,
              weight: line.weight,
              opacity: line.opacity ?? 0.95,
              dashArray: line.dashArray,
              lineCap: "round",
              lineJoin: "round",
            }}
          />
        ))}

        {points.map((point) => (
          <Marker
            key={point.id}
            position={[point.lat, point.lng]}
            interactive={false}
            keyboard={false}
            icon={
              point.kind === "user"
                ? getUserIcon()
                : getEndpointIcon(
                    point.text ?? "A",
                    point.color ?? "#123c32",
                    point.textColor ?? "#ffffff"
                  )
            }
            zIndexOffset={900}
          />
        ))}

        {markers.map((marker) => (
          <Marker
            key={marker.id}
            position={[marker.lat, marker.lng]}
            icon={getIssueIcon(marker)}
            title={marker.label}
            alt={marker.label}
            zIndexOffset={marker.selected ? 1000 : 0}
            eventHandlers={{ click: () => onMarkerSelect(marker.id) }}
          />
        ))}
      </MapContainer>

      {tileProblem && (
        <div
          role="status"
          className="pointer-events-none absolute bottom-8 left-1/2 z-[500] flex w-max max-w-[90%] -translate-x-1/2 items-center gap-2 rounded-full border border-line bg-surface/95 px-3.5 py-2 text-[11px] font-semibold text-warning shadow-card"
        >
          <CloudOff className="size-3.5 shrink-0" aria-hidden="true" />
          Map tiles could not load. Markers and panels still work.
        </div>
      )}
    </div>
  );
}
