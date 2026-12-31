import type { BadgeVariant } from "@/components/ui/Badge";
import {
  ISSUE_CATEGORIES,
  type SeverityId,
  type StoredComplaint,
} from "@/lib/report-issue";

/**
 * Fictional demo data for the interactive city map.
 * All records below are invented for the hackathon preview. They are not
 * real municipal complaints.
 */

export type TimelineStep = { label: string; date: string; done: boolean };

export const JAIPUR_CENTER: [number, number] = [26.885, 75.79];
export const JAIPUR_ZOOM = 12;

export type MapCategoryId =
  | "roads"
  | "garbage"
  | "water"
  | "streetlights"
  | "drainage"
  | "infrastructure"
  | "footpath";

export type MapCategory = {
  id: MapCategoryId;
  label: string;
  /** Marker colour (hex, used inline for Leaflet div icons). */
  color: string;
  /** Small white glyph drawn inside the map marker. */
  glyph: string;
};

export const MAP_CATEGORIES: MapCategory[] = [
  {
    id: "roads",
    label: "Road & Potholes",
    color: "#123c32",
    glyph:
      '<path d="M5.5 2 3.5 14M10.5 2l2 12M8 4.2v1.6M8 8v1.6M8 11.8v.4"/>',
  },
  {
    id: "garbage",
    label: "Garbage & Sanitation",
    color: "#1c7a4b",
    glyph:
      '<path d="M3 4.8h10M6.2 4.8V2.8h3.6v2M4.4 4.8l.7 8.4h5.8l.7-8.4M6.6 7.4v3.4M9.4 7.4v3.4"/>',
  },
  {
    id: "water",
    label: "Water Leakage",
    color: "#1d4ed8",
    glyph:
      '<path d="M8 2.2c2.1 2.5 3.9 4.7 3.9 6.8a3.9 3.9 0 0 1-7.8 0c0-2.1 1.8-4.3 3.9-6.8Z"/>',
  },
  {
    id: "streetlights",
    label: "Streetlights",
    color: "#b45309",
    glyph:
      '<path d="M5.6 10.2a3.9 3.9 0 1 1 4.8 0v1.6H5.6v-1.6ZM6.6 13.8h2.8"/>',
  },
  {
    id: "drainage",
    label: "Drainage & Sewage",
    color: "#6d28d9",
    glyph:
      '<path d="M2.2 6.2c1.4-1.4 2.8-1.4 4.2 0s2.8 1.4 4.2 0l1.2-.9M2.2 10.2c1.4-1.4 2.8-1.4 4.2 0s2.8 1.4 4.2 0l1.2-.9"/>',
  },
  {
    id: "infrastructure",
    label: "Public Infrastructure",
    color: "#475569",
    glyph:
      '<path d="M2.8 13.4V3.6h5.8v9.8M8.6 7h4.6v6.4M2 13.4h12M4.9 6h1.6M4.9 8.6h1.6M4.9 11.2h1.6M10.6 9.8h.8M10.6 11.6h.8"/>',
  },
  {
    id: "footpath",
    label: "Footpath & Accessibility",
    color: "#be185d",
    glyph:
      '<circle cx="8" cy="3.3" r="1.5"/><path d="M8 5.6v4.2M8 9.8l-2.2 4M8 9.8l2.2 4M4.6 7.4h6.8"/>',
  },
];

export function getMapCategory(id: MapCategoryId): MapCategory {
  return MAP_CATEGORIES.find((item) => item.id === id) ?? MAP_CATEGORIES[0];
}

export type MapStatusId = "reported" | "assigned" | "in_progress" | "resolved";

export type MapStatus = {
  id: MapStatusId;
  label: string;
  variant: BadgeVariant;
};

export const MAP_STATUSES: MapStatus[] = [
  { id: "reported", label: "Reported", variant: "neutral" },
  { id: "assigned", label: "Assigned", variant: "info" },
  { id: "in_progress", label: "In Progress", variant: "brand" },
  { id: "resolved", label: "Resolved", variant: "success" },
];

export function getMapStatus(id: MapStatusId): MapStatus {
  return MAP_STATUSES.find((item) => item.id === id) ?? MAP_STATUSES[0];
}

export const MAP_SEVERITIES: { id: SeverityId; label: string }[] = [
  { id: "low", label: "Low" },
  { id: "medium", label: "Medium" },
  { id: "high", label: "High" },
  { id: "critical", label: "Critical" },
];

export type MapIssue = {
  id: string;
  title: string;
  category: MapCategoryId;
  /** Display label, kept separate so locally saved "Other" reports render correctly. */
  categoryLabel: string;
  area: string;
  lat: number;
  lng: number;
  reportedDate: string;
  status: MapStatusId;
  severity: SeverityId;
  description: string;
  timeline: TimelineStep[];
  /** Seed team label from the fictional demo data (read by the authority workspace). */
  department?: string;
  /** True for demo complaints saved from the report form in this browser. */
  isLocal?: boolean;
  fullComplaintHref: string;
};

/* ---------- Demo timeline helper ---------- */

function addDays(dateLabel: string, days: number): string {
  const parsed = new Date(`${dateLabel} UTC`);
  if (Number.isNaN(parsed.getTime())) return dateLabel;
  parsed.setUTCDate(parsed.getUTCDate() + days);
  return new Intl.DateTimeFormat("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  }).format(parsed);
}

function timelineFor(
  status: MapStatusId,
  reportedDate: string,
  department: string
): TimelineStep[] {
  const assigned = status !== "reported";
  const inProgress = status === "in_progress" || status === "resolved";
  const resolved = status === "resolved";

  return [
    { label: "Issue reported (demo)", date: reportedDate, done: true },
    {
      label: `Assigned to ${department}`,
      date: assigned ? addDays(reportedDate, 1) : "Pending",
      done: assigned,
    },
    {
      label: "Work in progress",
      date: inProgress ? addDays(reportedDate, 2) : "Pending",
      done: inProgress,
    },
    {
      label: "Resolved",
      date: resolved ? addDays(reportedDate, 4) : "Pending",
      done: resolved,
    },
  ];
}

/* ---------- Demo issues (fictional) ---------- */

type DemoIssueSeed = {
  id: string;
  title: string;
  category: MapCategoryId;
  area: string;
  lat: number;
  lng: number;
  reportedDate: string;
  status: MapStatusId;
  severity: SeverityId;
  department: string;
  description: string;
};

const DEMO_ISSUE_SEEDS: DemoIssueSeed[] = [
  {
    id: "FMC-2026-00214",
    title: "Deep pothole on Vaishali Circle road",
    category: "roads",
    area: "Vaishali Nagar",
    lat: 26.9138,
    lng: 75.7385,
    reportedDate: "28 Dec 2026",
    status: "in_progress",
    severity: "high",
    department: "Roads team",
    description:
      "A deep pothole sits right at the Vaishali Circle turn. Two-wheelers swerve into the next lane to avoid it, and it holds water after every rain shower.",
  },
  {
    id: "FMC-2026-00213",
    title: "Overflowing bin near Amrapali Circle",
    category: "garbage",
    area: "Vaishali Nagar",
    lat: 26.9066,
    lng: 75.7452,
    reportedDate: "26 Dec 2026",
    status: "assigned",
    severity: "medium",
    department: "Sanitation team",
    description:
      "The community bin near Amrapali Circle has not been cleared for four days. Waste is spilling onto the footpath and stray animals scatter it further.",
  },
  {
    id: "FMC-2026-00212",
    title: "Water pipeline leak on Shipra Path",
    category: "water",
    area: "Mansarovar",
    lat: 26.8468,
    lng: 75.7645,
    reportedDate: "29 Dec 2026",
    status: "reported",
    severity: "high",
    department: "Water works team",
    description:
      "Water has been leaking from a pipeline joint on Shipra Path since yesterday. Drinking water is running down the road and pooling near the bus stop.",
  },
  {
    id: "FMC-2026-00211",
    title: "Broken footpath near Mansarovar metro",
    category: "footpath",
    area: "Mansarovar",
    lat: 26.8536,
    lng: 75.7578,
    reportedDate: "24 Dec 2026",
    status: "in_progress",
    severity: "medium",
    department: "Public works team",
    description:
      "Several footpath slabs near the metro station entrance are broken and uneven. Commuters step onto the road to pass, especially during the evening rush.",
  },
  {
    id: "FMC-2026-00210",
    title: "Dark stretch on Malviya Nagar sector 4",
    category: "streetlights",
    area: "Malviya Nagar",
    lat: 26.8582,
    lng: 75.8088,
    reportedDate: "27 Dec 2026",
    status: "assigned",
    severity: "medium",
    department: "Streetlighting team",
    description:
      "Three streetlights on the lane behind sector 4 park are not working. The stretch is very dark after 7 PM and feels unsafe for walkers and cyclists.",
  },
  {
    id: "FMC-2026-00209",
    title: "Open drain cover near Malviya Nagar park",
    category: "drainage",
    area: "Malviya Nagar",
    lat: 26.8512,
    lng: 75.7991,
    reportedDate: "22 Dec 2026",
    status: "resolved",
    severity: "critical",
    department: "Drainage team",
    description:
      "A drain cover beside the park gate was missing, leaving an open pit on the walking path. The demo record shows it closed with a new cover.",
  },
  {
    id: "FMC-2026-00208",
    title: "Waterlogged road near Jagatpura flyover",
    category: "water",
    area: "Jagatpura",
    lat: 26.8095,
    lng: 75.8412,
    reportedDate: "29 Dec 2026",
    status: "reported",
    severity: "high",
    department: "Drainage team",
    description:
      "Rain water is standing on the service road under the Jagatpura flyover. The water is knee deep in places and slows down all traffic.",
  },
  {
    id: "FMC-2026-00207",
    title: "Damaged speed breaker on Jagatpura road",
    category: "roads",
    area: "Jagatpura",
    lat: 26.8021,
    lng: 75.8502,
    reportedDate: "23 Dec 2026",
    status: "assigned",
    severity: "low",
    department: "Roads team",
    description:
      "The speed breaker near the school gate has worn away on one side. It is no longer visible after dark and gives two-wheelers a sharp jolt.",
  },
  {
    id: "FMC-2026-00206",
    title: "Streetlight flickering on C-Scheme lane",
    category: "streetlights",
    area: "C-Scheme",
    lat: 26.9038,
    lng: 75.8012,
    reportedDate: "25 Dec 2026",
    status: "in_progress",
    severity: "low",
    department: "Streetlighting team",
    description:
      "One streetlight on the inner lane behind the market keeps flickering all night. It is more distracting than helpful for people walking home.",
  },
  {
    id: "FMC-2026-00205",
    title: "Litter pile near C-Scheme market",
    category: "garbage",
    area: "C-Scheme",
    lat: 26.8991,
    lng: 75.8086,
    reportedDate: "21 Dec 2026",
    status: "resolved",
    severity: "medium",
    department: "Sanitation team",
    description:
      "Waste was piling up at the corner near the market gate for a week. The demo record shows the area was cleared and washed.",
  },
  {
    id: "FMC-2026-00204",
    title: "Broken bench at Raja Park promenade",
    category: "infrastructure",
    area: "Raja Park",
    lat: 26.8959,
    lng: 75.8274,
    reportedDate: "20 Dec 2026",
    status: "reported",
    severity: "low",
    department: "Parks team",
    description:
      "A concrete bench on the promenade has a broken seat and loose legs. Older visitors avoid it because it looks unsafe to sit on.",
  },
  {
    id: "FMC-2026-00203",
    title: "Drain overflow near Raja Park crossing",
    category: "drainage",
    area: "Raja Park",
    lat: 26.8998,
    lng: 75.8322,
    reportedDate: "28 Dec 2026",
    status: "reported",
    severity: "high",
    department: "Drainage team",
    description:
      "Waste water is overflowing from a drain near the main crossing. The road stays wet and slippery and the smell reaches the nearby shops.",
  },
  {
    id: "FMC-2026-00202",
    title: "Cracked road near Tonk Road junction",
    category: "roads",
    area: "Tonk Road",
    lat: 26.8622,
    lng: 75.7899,
    reportedDate: "27 Dec 2026",
    status: "assigned",
    severity: "medium",
    department: "Roads team",
    description:
      "The road surface has cracked into wide slabs near the junction. The edges are lifting and small stones scatter across the lane.",
  },
  {
    id: "FMC-2026-00201",
    title: "Water leak near Shyam Nagar bus stop",
    category: "water",
    area: "Shyam Nagar",
    lat: 26.8912,
    lng: 75.7471,
    reportedDate: "26 Dec 2026",
    status: "in_progress",
    severity: "medium",
    department: "Water works team",
    description:
      "A public tap near the bus stop is leaking continuously. Water flows across the waiting area and makes the ground muddy for commuters.",
  },
];

export const DEMO_MAP_ISSUES: MapIssue[] = DEMO_ISSUE_SEEDS.map((seed) => ({
  id: seed.id,
  title: seed.title,
  category: seed.category,
  categoryLabel: getMapCategory(seed.category).label,
  area: seed.area,
  lat: seed.lat,
  lng: seed.lng,
  reportedDate: seed.reportedDate,
  status: seed.status,
  severity: seed.severity,
  description: seed.description,
  timeline: timelineFor(seed.status, seed.reportedDate, seed.department),
  department: seed.department,
  fullComplaintHref: "/dashboard/complaints",
}));

/* ---------- Locally saved demo complaints (Task 04) ---------- */

const LOCAL_STATUS_MAP: Record<string, MapStatusId> = {
  submitted: "reported",
  assigned: "assigned",
  under_review: "assigned",
  in_progress: "in_progress",
  resolved: "resolved",
  rejected: "reported",
};

const LOCAL_CATEGORY_FALLBACK: Record<string, MapCategoryId> = {
  "Road & Potholes": "roads",
  "Garbage & Sanitation": "garbage",
  "Water Leakage": "water",
  Streetlights: "streetlights",
  "Drainage & Sewage": "drainage",
  "Public Infrastructure": "infrastructure",
  "Footpath & Accessibility": "footpath",
};

/**
 * Turn a complaint saved from the report form into a map issue.
 * Only complaints with browser-captured coordinates can be placed on the map.
 */
export function storedComplaintToMapIssue(
  record: StoredComplaint
): MapIssue | null {
  if (!record.coordinates) return null;
  if (!record.address || !record.severity) return null;

  const label = record.category;
  const categoryId =
    LOCAL_CATEGORY_FALLBACK[label] ??
    MAP_CATEGORIES.find((item) => item.label === label)?.id ??
    "infrastructure";
  // Keep the label consistent with the report form's category list.
  const knownLabel =
    ISSUE_CATEGORIES.find((item) => item.label === label)?.label ?? label;

  return {
    id: record.id,
    title: record.title,
    category: categoryId,
    categoryLabel: knownLabel,
    area: record.address.area || record.location,
    lat: record.coordinates.lat,
    lng: record.coordinates.lng,
    reportedDate: record.date,
    status: LOCAL_STATUS_MAP[record.status] ?? "reported",
    severity: record.severity,
    description: record.description,
    timeline: record.timeline.map((step) => ({ ...step })),
    isLocal: true,
    fullComplaintHref: `/dashboard/complaints?complaint=${record.id}`,
  };
}
