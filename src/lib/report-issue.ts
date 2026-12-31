import {
  Accessibility,
  Building2,
  Construction,
  Droplets,
  Ellipsis,
  Lightbulb,
  Trash2,
  Waves,
  type LucideIcon,
} from "lucide-react";
import type { BadgeVariant } from "@/components/ui/Badge";
import type { DemoComplaint } from "@/lib/dashboard-data";

/**
 * Data, validation and local storage helpers for the demo complaint
 * registration flow. Nothing here talks to a server or external API.
 */

/* ---------- Categories ---------- */

export type CategoryId =
  | "roads"
  | "garbage"
  | "water"
  | "streetlights"
  | "drainage"
  | "infrastructure"
  | "footpath"
  | "other";

export type IssueCategory = {
  id: CategoryId;
  label: string;
  icon: LucideIcon;
  hint: string;
};

export const ISSUE_CATEGORIES: IssueCategory[] = [
  {
    id: "roads",
    label: "Road & Potholes",
    icon: Construction,
    hint: "Potholes, broken roads, speed breakers",
  },
  {
    id: "garbage",
    label: "Garbage & Sanitation",
    icon: Trash2,
    hint: "Waste piles, overflowing bins, cleaning",
  },
  {
    id: "water",
    label: "Water Leakage",
    icon: Droplets,
    hint: "Leaking pipes, taps or water tanks",
  },
  {
    id: "streetlights",
    label: "Streetlights",
    icon: Lightbulb,
    hint: "Dark streets, broken or flickering lights",
  },
  {
    id: "drainage",
    label: "Drainage & Sewage",
    icon: Waves,
    hint: "Blocked drains, open manholes, sewage",
  },
  {
    id: "infrastructure",
    label: "Public Infrastructure",
    icon: Building2,
    hint: "Parks, benches, public buildings, signs",
  },
  {
    id: "footpath",
    label: "Footpath & Accessibility",
    icon: Accessibility,
    hint: "Broken footpaths, ramps, crossings",
  },
  {
    id: "other",
    label: "Other",
    icon: Ellipsis,
    hint: "Anything else that needs attention",
  },
];

/* ---------- Severity ---------- */

export type SeverityId = "low" | "medium" | "high" | "critical";

export type IssueSeverity = {
  id: SeverityId;
  label: string;
  description: string;
  level: 1 | 2 | 3 | 4;
  dot: string;
  activeBar: string;
  selected: string;
  badge: BadgeVariant;
};

export const ISSUE_SEVERITIES: IssueSeverity[] = [
  {
    id: "low",
    label: "Low",
    description: "Minor problem. No immediate risk to people.",
    level: 1,
    dot: "bg-success",
    activeBar: "bg-success",
    selected: "border-success/50 bg-success-soft/60 ring-1 ring-success/25",
    badge: "success",
  },
  {
    id: "medium",
    label: "Medium",
    description: "Needs attention soon but is not urgent.",
    level: 2,
    dot: "bg-warning",
    activeBar: "bg-warning",
    selected: "border-warning/50 bg-warning-soft/70 ring-1 ring-warning/25",
    badge: "warning",
  },
  {
    id: "high",
    label: "High",
    description: "Disrupts daily life or may become unsafe.",
    level: 3,
    dot: "bg-[#c2410c]",
    activeBar: "bg-[#c2410c]",
    selected: "border-[#c2410c]/45 bg-[#fff1e6] ring-1 ring-[#c2410c]/20",
    badge: "danger",
  },
  {
    id: "critical",
    label: "Critical",
    description: "Immediate danger to people or property.",
    level: 4,
    dot: "bg-danger",
    activeBar: "bg-danger",
    selected: "border-danger/50 bg-danger-soft/70 ring-1 ring-danger/25",
    badge: "danger",
  },
];

/* ---------- Media rules ---------- */

export const MAX_MEDIA_FILES = 5;
export const MAX_IMAGE_BYTES = 5 * 1024 * 1024;
export const MAX_VIDEO_BYTES = 50 * 1024 * 1024;

const ACCEPTED_IMAGE_TYPES = ["image/jpeg", "image/png", "image/webp", "image/gif"];
const ACCEPTED_VIDEO_TYPES = ["video/mp4", "video/webm", "video/quicktime"];
const IMAGE_EXTENSIONS = ["jpg", "jpeg", "png", "webp", "gif"];
const VIDEO_EXTENSIONS = ["mp4", "webm", "mov"];

export const MEDIA_ACCEPT = [
  ...ACCEPTED_IMAGE_TYPES,
  ...ACCEPTED_VIDEO_TYPES,
].join(",");

export type MediaKind = "image" | "video";

/** An attached local file with its browser-only preview URL. */
export type MediaItem = {
  id: string;
  file: File;
  url: string;
  kind: MediaKind;
};

export function getMediaKind(file: File): MediaKind | null {
  if (ACCEPTED_IMAGE_TYPES.includes(file.type)) return "image";
  if (ACCEPTED_VIDEO_TYPES.includes(file.type)) return "video";
  // Some browsers report an empty type for local files; fall back to the extension.
  const extension = file.name.split(".").pop()?.toLowerCase() ?? "";
  if (IMAGE_EXTENSIONS.includes(extension)) return "image";
  if (VIDEO_EXTENSIONS.includes(extension)) return "video";
  return null;
}

export function validateMediaFile(file: File): string | null {
  const kind = getMediaKind(file);
  if (!kind) {
    return "Unsupported file type. Add JPG, PNG, WEBP, GIF, MP4, WEBM or MOV files.";
  }
  if (kind === "image" && file.size > MAX_IMAGE_BYTES) {
    return "Image is larger than 5 MB.";
  }
  if (kind === "video" && file.size > MAX_VIDEO_BYTES) {
    return "Video is larger than 50 MB.";
  }
  if (file.size === 0) {
    return "This file is empty.";
  }
  return null;
}

export function formatFileSize(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${Math.round(bytes / 1024)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

/* ---------- Draft and validation ---------- */

export const TITLE_MIN = 5;
export const TITLE_MAX = 80;
export const DESCRIPTION_MIN = 30;
export const DESCRIPTION_MAX = 600;
export const PIN_LENGTH = 6;

export type ReportDraft = {
  category: CategoryId | "";
  title: string;
  description: string;
  address: string;
  area: string;
  city: string;
  pinCode: string;
  landmark: string;
  severity: SeverityId | "";
  publicAccessImpact: boolean;
};

export const emptyReportDraft: ReportDraft = {
  category: "",
  title: "",
  description: "",
  address: "",
  area: "",
  city: "Jaipur",
  pinCode: "",
  landmark: "",
  severity: "",
  publicAccessImpact: false,
};

export type ReportErrorKey =
  | "category"
  | "title"
  | "description"
  | "address"
  | "area"
  | "city"
  | "pinCode"
  | "severity"
  | "consent";

export type ReportErrors = Partial<Record<ReportErrorKey, string>>;

export function validateIssueDetails(draft: ReportDraft): ReportErrors {
  const errors: ReportErrors = {};

  if (!draft.category) {
    errors.category = "Select a category for this issue.";
  }

  const title = draft.title.trim();
  if (!title) {
    errors.title = "Add a short title for the issue.";
  } else if (title.length < TITLE_MIN) {
    errors.title = `Use at least ${TITLE_MIN} characters.`;
  } else if (title.length > TITLE_MAX) {
    errors.title = `Keep the title under ${TITLE_MAX} characters.`;
  }

  const description = draft.description.trim();
  if (!description) {
    errors.description = "Describe the issue in a few words.";
  } else if (description.length < DESCRIPTION_MIN) {
    errors.description = `Add at least ${DESCRIPTION_MIN} characters so the issue is clear.`;
  } else if (description.length > DESCRIPTION_MAX) {
    errors.description = `Keep the description under ${DESCRIPTION_MAX} characters.`;
  }

  return errors;
}

export function validateLocation(draft: ReportDraft): ReportErrors {
  const errors: ReportErrors = {};

  if (draft.address.trim().length < 5) {
    errors.address = "Enter the full address of the issue.";
  }
  if (!draft.area.trim()) {
    errors.area = "Enter the area or locality.";
  }
  if (!draft.city.trim()) {
    errors.city = "Enter the city.";
  }
  if (!new RegExp(`^\\d{${PIN_LENGTH}}$`).test(draft.pinCode.trim())) {
    errors.pinCode = `Enter a valid ${PIN_LENGTH}-digit PIN code.`;
  }
  if (!draft.severity) {
    errors.severity = "Choose how severe the issue is.";
  }

  return errors;
}

export function validateConsent(consent: boolean): ReportErrors {
  return consent
    ? {}
    : { consent: "Please confirm that the information is accurate." };
}

/* ---------- Browser geolocation ---------- */

export type GeoCoordinates = { lat: number; lng: number };

export type GeoState =
  | { status: "idle" }
  | { status: "loading" }
  | { status: "success"; coords: GeoCoordinates & { accuracy: number } }
  | { status: "error"; message: string };

export function geoErrorMessage(code: number): string {
  if (code === 1) {
    return "Location permission was denied. You can still enter the address manually below.";
  }
  if (code === 2) {
    return "Your location is not available right now. Enter the address manually below.";
  }
  if (code === 3) {
    return "The location request timed out. Try again or enter the address manually below.";
  }
  return "We could not get your location. Enter the address manually below.";
}

/* ---------- Local demo complaint store ---------- */

const COMPLAINTS_KEY = "fmc-demo-complaints";
// Demo IDs continue from the last seeded dashboard record (FMC-2026-00124).
const BASE_COMPLAINT_NUMBER = 124;

export type StoredMedia = {
  name: string;
  kind: MediaKind;
  size: number;
};

export type StoredComplaint = DemoComplaint & {
  severity: SeverityId;
  publicAccessImpact: boolean;
  address: {
    fullAddress: string;
    area: string;
    city: string;
    pinCode: string;
    landmark: string;
  };
  coordinates: GeoCoordinates | null;
  media: StoredMedia[];
  createdAt: string;
  demo: true;
};

const EMPTY_COMPLAINTS: StoredComplaint[] = [];

let cachedRaw: string | null | undefined = undefined;
let cachedList: StoredComplaint[] = EMPTY_COMPLAINTS;

const listeners = new Set<() => void>();

function isStoredComplaint(value: unknown): value is StoredComplaint {
  if (typeof value !== "object" || value === null) return false;
  const item = value as Record<string, unknown>;
  return (
    typeof item.id === "string" &&
    typeof item.title === "string" &&
    typeof item.category === "string" &&
    typeof item.date === "string" &&
    typeof item.description === "string"
  );
}

function parseComplaints(raw: string | null): StoredComplaint[] {
  if (!raw) return EMPTY_COMPLAINTS;
  try {
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) return EMPTY_COMPLAINTS;
    return parsed.filter(isStoredComplaint);
  } catch {
    return EMPTY_COMPLAINTS;
  }
}

/**
 * Snapshot for useSyncExternalStore. Returns a cached reference so React
 * does not loop when localStorage holds the same data.
 */
export function getComplaints(): StoredComplaint[] {
  if (typeof window === "undefined") return EMPTY_COMPLAINTS;

  let raw: string | null = null;
  try {
    raw = window.localStorage.getItem(COMPLAINTS_KEY);
  } catch {
    raw = null;
  }

  if (raw === cachedRaw) return cachedList;

  cachedRaw = raw;
  cachedList = parseComplaints(raw);
  return cachedList;
}

export function getServerComplaints(): StoredComplaint[] {
  return EMPTY_COMPLAINTS;
}

export function subscribeComplaints(onChange: () => void): () => void {
  listeners.add(onChange);
  window.addEventListener("storage", onChange);
  return () => {
    listeners.delete(onChange);
    window.removeEventListener("storage", onChange);
  };
}

function writeComplaints(list: StoredComplaint[]): void {
  const serialized = JSON.stringify(list);
  try {
    window.localStorage.setItem(COMPLAINTS_KEY, serialized);
    cachedRaw = serialized;
  } catch {
    // Storage can be blocked; keep the list in memory for this tab.
    cachedRaw = null;
  }
  cachedList = list;
  listeners.forEach((listener) => listener());
}

function nextComplaintId(existing: StoredComplaint[]): string {
  const highest = existing.reduce((max, item) => {
    const match = /^FMC-2026-(\d+)$/.exec(item.id);
    return match ? Math.max(max, Number(match[1])) : max;
  }, BASE_COMPLAINT_NUMBER);
  return `FMC-2026-${String(highest + 1).padStart(5, "0")}`;
}

export type NewComplaintInput = {
  draft: ReportDraft;
  media: StoredMedia[];
  coordinates: GeoCoordinates | null;
};

export type StoredComplaintPatch = {
  status?: StoredComplaint["status"];
  severity?: SeverityId;
  lastUpdate?: string;
  timeline?: StoredComplaint["timeline"];
};

/**
 * Apply a compatible update to a complaint saved in this browser (used by
 * the demo authority workspace to mirror status and severity changes).
 * Other complaints and all other fields are kept as they are. Returns true
 * when a matching record was found and updated.
 */
export function patchStoredComplaint(
  id: string,
  patch: StoredComplaintPatch
): boolean {
  if (typeof window === "undefined") return false;
  const existing = getComplaints();
  let found = false;
  const next = existing.map((record) => {
    if (record.id !== id) return record;
    found = true;
    return { ...record, ...patch };
  });
  if (!found) return false;
  writeComplaints(next);
  return true;
}

/**
 * Create a demo complaint, store it in localStorage and return the saved
 * record. This never leaves the browser.
 */
export function saveComplaint({
  draft,
  media,
  coordinates,
}: NewComplaintInput): StoredComplaint {
  const existing = getComplaints();
  const now = new Date();
  const dateLabel = new Intl.DateTimeFormat("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  }).format(now);
  const category = ISSUE_CATEGORIES.find((item) => item.id === draft.category);
  const id = nextComplaintId(existing);

  const record: StoredComplaint = {
    id,
    title: draft.title.trim(),
    location: `${draft.area.trim()}, ${draft.city.trim()}`,
    category: category?.label ?? "Other",
    status: "submitted",
    date: dateLabel,
    description: draft.description.trim(),
    lastUpdate: "Submitted as a demo complaint · saved in this browser",
    timeline: [
      { label: "Complaint submitted (demo)", date: dateLabel, done: true },
      { label: "Assigned to a department", date: "Pending", done: false },
      { label: "Work in progress", date: "Pending", done: false },
      { label: "Resolved", date: "Pending", done: false },
    ],
    severity: (draft.severity || "medium") as SeverityId,
    publicAccessImpact: draft.publicAccessImpact,
    address: {
      fullAddress: draft.address.trim(),
      area: draft.area.trim(),
      city: draft.city.trim(),
      pinCode: draft.pinCode.trim(),
      landmark: draft.landmark.trim(),
    },
    coordinates,
    media,
    createdAt: now.toISOString(),
    demo: true,
  };

  writeComplaints([record, ...existing]);
  return record;
}
