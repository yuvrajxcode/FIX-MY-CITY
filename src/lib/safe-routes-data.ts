import {
  Ban,
  CircleAlert,
  Construction,
  Footprints,
  LightbulbOff,
  TriangleAlert,
  Waves,
  type LucideIcon,
} from "lucide-react";

/**
 * Illustrative demo data for the Safe & Accessible Routes page.
 * Routes, distances and accessibility reports are invented for the preview.
 * They are not verified safe routes and not live navigation.
 */

/* ---------- Accessibility categories ---------- */

export type AccessCategoryId =
  | "blocked_footpath"
  | "damaged_sidewalk"
  | "unsafe_crossing"
  | "open_manhole"
  | "waterlogged_roads"
  | "construction_barriers"
  | "poor_street_lighting";

export type AccessCategory = {
  id: AccessCategoryId;
  label: string;
  color: string;
  glyph: string;
  icon: LucideIcon;
};

export const ACCESS_CATEGORIES: AccessCategory[] = [
  {
    id: "blocked_footpath",
    label: "Blocked Footpaths",
    color: "#b42318",
    glyph: '<circle cx="8" cy="8" r="5.4"/><path d="M4.2 4.2l7.6 7.6"/>',
    icon: Ban,
  },
  {
    id: "damaged_sidewalk",
    label: "Damaged Sidewalks",
    color: "#b45309",
    glyph:
      '<path d="M2 12.6h12M4.6 12.6V9.2l2-1.8-1.5-1.9 2.4-2M9.8 12.6V9.4l2-1.6"/>',
    icon: Footprints,
  },
  {
    id: "unsafe_crossing",
    label: "Unsafe Crossings",
    color: "#6d28d9",
    glyph: '<path d="M8 2.6 14 13H2L8 2.6ZM8 6.6v3.2M8 11.4v.2"/>',
    icon: TriangleAlert,
  },
  {
    id: "open_manhole",
    label: "Open Manholes",
    color: "#0f766e",
    glyph:
      '<circle cx="8" cy="8" r="5.4"/><circle cx="8" cy="8" r="2"/><path d="M8 2.6v3M8 10.4v3M2.6 8h3M10.4 8h3"/>',
    icon: CircleAlert,
  },
  {
    id: "waterlogged_roads",
    label: "Waterlogged Roads",
    color: "#1d4ed8",
    glyph:
      '<path d="M2.2 6.2c1.4-1.4 2.8-1.4 4.2 0s2.8 1.4 4.2 0l1.2-.9M2.2 10.2c1.4-1.4 2.8-1.4 4.2 0s2.8 1.4 4.2 0l1.2-.9"/>',
    icon: Waves,
  },
  {
    id: "construction_barriers",
    label: "Construction Barriers",
    color: "#64748b",
    glyph:
      '<path d="M2.6 5.4h10.8v4.8H2.6zM2.6 7.8h10.8M5.4 5.4 4.2 10.2M10.6 5.4l-1.2 4.8M4.4 13.6h7.2M5.4 10.2v3.4M10.6 10.2v3.4"/>',
    icon: Construction,
  },
  {
    id: "poor_street_lighting",
    label: "Poor Street Lighting",
    color: "#17221e",
    glyph:
      '<path d="M5.8 10a3.6 3.6 0 1 1 4.4 0v1.4H5.8V10ZM6.6 13.4h2.8M2.4 2.4l11.2 11.2"/>',
    icon: LightbulbOff,
  },
];

export function getAccessCategory(id: AccessCategoryId): AccessCategory {
  return ACCESS_CATEGORIES.find((item) => item.id === id) ?? ACCESS_CATEGORIES[0];
}

/* ---------- Demo accessibility reports (fictional) ---------- */

export type AccessIssue = {
  id: string;
  title: string;
  category: AccessCategoryId;
  area: string;
  lat: number;
  lng: number;
  reportedDate: string;
  description: string;
};

export const DEMO_ACCESS_ISSUES: AccessIssue[] = [
  {
    id: "ACC-2026-012",
    title: "Footpath blocked by parked vehicles",
    category: "blocked_footpath",
    area: "Vaishali Nagar",
    lat: 26.9105,
    lng: 75.7412,
    reportedDate: "27 Dec 2026",
    description:
      "Cars and scooters are parked across the footpath near the market lane. Walkers, including wheelchair users, have to step onto the road to pass.",
  },
  {
    id: "ACC-2026-011",
    title: "Broken sidewalk slabs near Amrapali Circle",
    category: "damaged_sidewalk",
    area: "Vaishali Nagar",
    lat: 26.9072,
    lng: 75.744,
    reportedDate: "25 Dec 2026",
    description:
      "Many sidewalk slabs are cracked and tilted. The gaps can catch small wheels and are easy to trip over after dark.",
  },
  {
    id: "ACC-2026-010",
    title: "Unsafe crossing near Mansarovar metro",
    category: "unsafe_crossing",
    area: "Mansarovar",
    lat: 26.852,
    lng: 75.7596,
    reportedDate: "26 Dec 2026",
    description:
      "The zebra crossing near the metro station is faded and there is no clear signal time for pedestrians. People cross between fast-moving vehicles.",
  },
  {
    id: "ACC-2026-009",
    title: "Open manhole on Shipra Path",
    category: "open_manhole",
    area: "Mansarovar",
    lat: 26.8472,
    lng: 75.765,
    reportedDate: "29 Dec 2026",
    description:
      "A manhole cover on Shipra Path is missing and the pit is open on the edge of the road. It is hard to see at night and needs a barrier.",
  },
  {
    id: "ACC-2026-008",
    title: "Waterlogged road near Malviya Nagar sector 4",
    category: "waterlogged_roads",
    area: "Malviya Nagar",
    lat: 26.8576,
    lng: 75.8076,
    reportedDate: "28 Dec 2026",
    description:
      "Standing water covers the road and the footpath edge near sector 4. Pedestrians cannot see the potholes hidden under the water.",
  },
  {
    id: "ACC-2026-007",
    title: "Construction barrier on footpath",
    category: "construction_barriers",
    area: "Malviya Nagar",
    lat: 26.854,
    lng: 75.8022,
    reportedDate: "24 Dec 2026",
    description:
      "A construction barrier blocks the footpath on one side and there is no temporary walking path. Wheelchair users must use the main road.",
  },
  {
    id: "ACC-2026-006",
    title: "Poor street lighting near Jagatpura crossing",
    category: "poor_street_lighting",
    area: "Jagatpura",
    lat: 26.8082,
    lng: 75.844,
    reportedDate: "27 Dec 2026",
    description:
      "The crossing near the school has very dim lighting. Drivers cannot see pedestrians clearly and walkers avoid it after sunset.",
  },
  {
    id: "ACC-2026-005",
    title: "Damaged sidewalk near Jagatpura market",
    category: "damaged_sidewalk",
    area: "Jagatpura",
    lat: 26.804,
    lng: 75.8491,
    reportedDate: "23 Dec 2026",
    description:
      "The sidewalk outside the market is broken near the drain. A temporary metal sheet covers part of it but the edges are sharp.",
  },
  {
    id: "ACC-2026-004",
    title: "Footpath blocked near C-Scheme park",
    category: "blocked_footpath",
    area: "C-Scheme",
    lat: 26.9018,
    lng: 75.8034,
    reportedDate: "26 Dec 2026",
    description:
      "Shop goods are stacked on the footpath outside the park gate. The walking space left is too narrow for a wheelchair or pram.",
  },
  {
    id: "ACC-2026-003",
    title: "Unsafe crossing on C-Scheme road",
    category: "unsafe_crossing",
    area: "C-Scheme",
    lat: 26.8985,
    lng: 75.8072,
    reportedDate: "22 Dec 2026",
    description:
      "There is no marked crossing near the market entrance. Families cross a busy lane at a blind corner.",
  },
  {
    id: "ACC-2026-002",
    title: "Open manhole near Tonk Road junction",
    category: "open_manhole",
    area: "Tonk Road",
    lat: 26.8628,
    lng: 75.789,
    reportedDate: "28 Dec 2026",
    description:
      "A manhole cover near the junction is partly broken and sits below the road level. Two-wheelers swerve suddenly when they spot it.",
  },
  {
    id: "ACC-2026-001",
    title: "Construction barrier near Shyam Nagar",
    category: "construction_barriers",
    area: "Shyam Nagar",
    lat: 26.8886,
    lng: 75.7498,
    reportedDate: "21 Dec 2026",
    description:
      "Work material and barriers take up half of the road near the bus stop. Walking around it means stepping into moving traffic.",
  },
];

/* ---------- Route places ---------- */

export type RoutePlaceId =
  | "vaishali"
  | "mansarovar"
  | "malviya"
  | "jagatpura"
  | "cscheme";

export type RoutePlace = {
  id: RoutePlaceId;
  label: string;
  lat: number;
  lng: number;
};

export const ROUTE_PLACES: RoutePlace[] = [
  { id: "vaishali", label: "Vaishali Nagar", lat: 26.9124, lng: 75.74 },
  { id: "mansarovar", label: "Mansarovar", lat: 26.85, lng: 75.762 },
  { id: "malviya", label: "Malviya Nagar", lat: 26.856, lng: 75.806 },
  { id: "jagatpura", label: "Jagatpura", lat: 26.806, lng: 75.846 },
  { id: "cscheme", label: "C-Scheme", lat: 26.902, lng: 75.805 },
];

export function getRoutePlace(id: RoutePlaceId): RoutePlace {
  return ROUTE_PLACES.find((place) => place.id === id) ?? ROUTE_PLACES[0];
}

/* ---------- Route segment styles ---------- */

export type RouteStyleId = "normal" | "concern" | "difficult";

export type RouteStyle = {
  id: RouteStyleId;
  label: string;
  description: string;
  color: string;
  weight: number;
  dashArray?: string;
};

export const ROUTE_STYLES: RouteStyle[] = [
  {
    id: "normal",
    label: "Normal route segment",
    description: "No accessibility issue is marked in the demo data.",
    color: "#123c32",
    weight: 5,
  },
  {
    id: "concern",
    label: "Reported accessibility concern",
    description: "An accessibility issue is reported near this segment.",
    color: "#b45309",
    weight: 5,
    dashArray: "10 8",
  },
  {
    id: "difficult",
    label: "Potentially difficult to access",
    description: "The demo marks this segment as harder to use.",
    color: "#b42318",
    weight: 5,
    dashArray: "3 8",
  },
];

export function getRouteStyle(id: RouteStyleId): RouteStyle {
  return ROUTE_STYLES.find((item) => item.id === id) ?? ROUTE_STYLES[0];
}

/* ---------- Illustrative route builder ---------- */

/** Segment styles per unordered place pair (keys are sorted place ids). */
const PAIR_STYLES: Record<string, [RouteStyleId, RouteStyleId, RouteStyleId]> =
  {
    "mansarovar|vaishali": ["normal", "concern", "normal"],
    "malviya|vaishali": ["normal", "normal", "concern"],
    "jagatpura|vaishali": ["normal", "concern", "difficult"],
    "cscheme|vaishali": ["normal", "normal", "normal"],
    "malviya|mansarovar": ["concern", "normal", "normal"],
    "jagatpura|mansarovar": ["normal", "difficult", "normal"],
    "cscheme|mansarovar": ["normal", "concern", "normal"],
    "jagatpura|malviya": ["normal", "concern", "concern"],
    "cscheme|malviya": ["normal", "normal", "difficult"],
    "cscheme|jagatpura": ["concern", "normal", "difficult"],
  };

function haversineKm(
  a: { lat: number; lng: number },
  b: { lat: number; lng: number }
): number {
  const toRad = (value: number) => (value * Math.PI) / 180;
  const dLat = toRad(b.lat - a.lat);
  const dLng = toRad(b.lng - a.lng);
  const lat1 = toRad(a.lat);
  const lat2 = toRad(b.lat);
  const h =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(lat1) * Math.cos(lat2) * Math.sin(dLng / 2) ** 2;
  return 6371 * 2 * Math.asin(Math.min(1, Math.sqrt(h)));
}

/** Quadratic curve between two points with a fixed sideways bend. */
function sampleCurve(
  a: RoutePlace,
  b: RoutePlace,
  bend: number
): [number, number][] {
  const midLat = (a.lat + b.lat) / 2;
  const midLng = (a.lng + b.lng) / 2;
  const dLng = b.lng - a.lng;
  const dLat = b.lat - a.lat;
  const ctrlLng = midLng - dLat * bend;
  const ctrlLat = midLat + dLng * bend;

  const points: [number, number][] = [];
  for (let i = 0; i <= 20; i += 1) {
    const t = i / 20;
    const u = 1 - t;
    const lat = u * u * a.lat + 2 * u * t * ctrlLat + t * t * b.lat;
    const lng = u * u * a.lng + 2 * u * t * ctrlLng + t * t * b.lng;
    points.push([Number(lat.toFixed(5)), Number(lng.toFixed(5))]);
  }
  return points;
}

export type DemoRouteSegment = {
  id: string;
  style: RouteStyleId;
  points: [number, number][];
};

export type DemoRoute = {
  key: string;
  start: RoutePlace;
  end: RoutePlace;
  distanceKm: number;
  segments: DemoRouteSegment[];
  allPoints: [number, number][];
  concerns: AccessIssue[];
  summary: string;
};

function nearestDistanceKm(
  point: { lat: number; lng: number },
  line: [number, number][]
): number {
  let best = Number.POSITIVE_INFINITY;
  for (const [lat, lng] of line) {
    const distance = haversineKm(point, { lat, lng });
    if (distance < best) best = distance;
  }
  return best;
}

/**
 * Build a deterministic illustrative route between two places.
 * Returns null when the start and destination are the same.
 */
export function buildDemoRoute(
  startId: RoutePlaceId,
  endId: RoutePlaceId
): DemoRoute | null {
  if (startId === endId) return null;

  const start = getRoutePlace(startId);
  const end = getRoutePlace(endId);
  const startFirst = startId.localeCompare(endId) <= 0;
  const first = startFirst ? start : end;
  const second = startFirst ? end : start;
  const pairKey = `${first.id}|${second.id}`;

  const styles: RouteStyleId[] = [...(PAIR_STYLES[pairKey] ?? ["normal"])];
  const curve = sampleCurve(first, second, 0.14);

  let segments: DemoRouteSegment[] = [
    { id: "seg-1", style: styles[0], points: curve.slice(0, 8) },
    { id: "seg-2", style: styles[1], points: curve.slice(7, 15) },
    { id: "seg-3", style: styles[2], points: curve.slice(14) },
  ];

  if (!startFirst) {
    segments = segments
      .reverse()
      .map((segment, index) => ({
        ...segment,
        id: `seg-${segments.length - index}`,
        points: [...segment.points].reverse(),
      }));
  }

  const allPoints: [number, number][] = segments.flatMap(
    (segment) => segment.points
  );

  const concerns = DEMO_ACCESS_ISSUES.map((issue) => ({
    issue,
    distance: nearestDistanceKm(issue, allPoints),
  }))
    .filter((entry) => entry.distance <= 1.15)
    .sort((a, b) => a.distance - b.distance)
    .slice(0, 3)
    .map((entry) => entry.issue);

  const straightKm = haversineKm(first, second);
  const distanceKm = Math.round(straightKm * 1.32 * 10) / 10;

  const concernSegments = styles.filter((style) => style === "concern").length;
  const difficultSegments = styles.filter(
    (style) => style === "difficult"
  ).length;
  const flaggedTotal = concernSegments + difficultSegments;

  const summary =
    flaggedTotal === 0
      ? `An illustrative route from ${start.label} to ${end.label} with no accessibility concerns flagged in the demo data.`
      : `An illustrative route from ${start.label} to ${end.label}. ${flaggedTotal} of 3 segments ${
          flaggedTotal === 1 ? "has" : "have"
        } an accessibility concern or difficulty flagged in the demo data.`;

  return {
    key: `${startId}|${endId}`,
    start,
    end,
    distanceKm,
    segments,
    allPoints,
    concerns,
    summary,
  };
}
