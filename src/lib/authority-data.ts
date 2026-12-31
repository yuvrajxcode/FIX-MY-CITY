import { Ellipsis, type LucideIcon } from "lucide-react";
import {
  CITY_AREAS,
  DEPARTMENTS,
  type DepartmentId,
} from "@/lib/cityconnect-data";
import {
  DEMO_MAP_ISSUES,
  MAP_CATEGORIES,
  type MapCategoryId,
  type MapIssue,
  type MapStatusId,
  type TimelineStep,
} from "@/lib/city-map-data";
import { demoComplaints, type DemoComplaint } from "@/lib/dashboard-data";
import {
  ISSUE_CATEGORIES,
  ISSUE_SEVERITIES,
  type CategoryId,
  type GeoCoordinates,
  type SeverityId,
  type StoredComplaint,
  type StoredMedia,
} from "@/lib/report-issue";
import { trackingStatusFromComplaintStatus } from "@/lib/tracking-data";

/**
 * View model for the demo authority workspace.
 *
 * It combines three existing complaint sources without copying or changing
 * them:
 *  - complaints saved from the report form in this browser (Task 04 store)
 *  - the fictional city map demo issues (Task 05)
 *  - the seeded demo complaints on the citizen dashboard (Task 03)
 *
 * Authority-side updates (status, severity, department) live in a separate
 * local store (authority-store.ts) keyed by complaint ID and are applied on
 * top of these records. Nothing here talks to a server, a department or any
 * government database.
 */

export type AuthorityStatusId = MapStatusId;

export type AuthoritySource = "map" | "dashboard" | "local";

export type AuthorityEventKind = "status" | "severity" | "department";

/** One saved demo authority action for a complaint. */
export type AuthorityEvent = {
  at: string;
  kind: AuthorityEventKind;
  /** The new status id, severity id or department id. */
  value: string;
  /** Short human-readable summary such as "Status changed to Resolved". */
  text: string;
};

/** Local authority-side updates for one complaint ID. */
export type AuthorityOverride = {
  status?: AuthorityStatusId;
  severity?: SeverityId;
  departmentId?: DepartmentId;
  updatedAt?: string;
  events: AuthorityEvent[];
};

export type AuthorityOverrideMap = Record<string, AuthorityOverride>;

export type AuthorityComplaint = {
  id: string;
  title: string;
  description: string;
  /** Map category for the marker colour and glyph. */
  categoryId: MapCategoryId;
  /** Report-form category label, e.g. "Road & Potholes". */
  categoryLabel: string;
  area: string;
  location: string;
  reportedDate: string;
  /** "YYYY-MM-DD" when the reported date can be parsed. */
  reportedDateKey: string | null;
  /** Effective status after any demo authority update. */
  status: AuthorityStatusId;
  /** Effective severity after any demo authority update. */
  severity: SeverityId;
  /** Effective department after any demo authority update. */
  departmentId: DepartmentId | null;
  coordinates: GeoCoordinates | null;
  media: StoredMedia[];
  isLocal: boolean;
  source: AuthoritySource;
  /** Timeline that reflects the current status and department. */
  timeline: TimelineStep[];
  /** "YYYY-MM-DD" when the complaint is resolved, else null. */
  resolvedDateKey: string | null;
  lastUpdate: string;
  baseStatus: AuthorityStatusId;
  baseSeverity: SeverityId;
  baseDepartmentId: DepartmentId | null;
};

/* ---------- Date helpers (demo dates are fixed in Dec 2026) ---------- */

const MONTH_SHORT = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
];

function pad(value: number): string {
  return String(value).padStart(2, "0");
}

/** "28 Dec 2026" → "2026-12-28". Returns null for other formats. */
export function dateKeyFromLabel(label: string): string | null {
  const match = /^(\d{1,2})\s+([A-Za-z]{3,9})\s+(\d{4})$/.exec(label.trim());
  if (!match) return null;
  const monthIndex = MONTH_SHORT.findIndex(
    (name) => name.toLowerCase() === match[2].slice(0, 3).toLowerCase()
  );
  if (monthIndex < 0) return null;
  const day = Number(match[1]);
  if (day < 1 || day > 31) return null;
  return `${match[3]}-${pad(monthIndex + 1)}-${pad(day)}`;
}

/** ISO timestamp → local "YYYY-MM-DD". */
export function dateKeyFromIso(iso: string | undefined): string | null {
  if (!iso) return null;
  const parsed = new Date(iso);
  if (Number.isNaN(parsed.getTime())) return null;
  return `${parsed.getFullYear()}-${pad(parsed.getMonth() + 1)}-${pad(
    parsed.getDate()
  )}`;
}

/** ISO timestamp → "31 Dec 2026". */
export function dateLabelFromIso(iso: string): string {
  const parsed = new Date(iso);
  if (Number.isNaN(parsed.getTime())) return "Date not recorded";
  return `${parsed.getDate()} ${MONTH_SHORT[parsed.getMonth()]} ${parsed.getFullYear()}`;
}

/** ISO timestamp → "31 Dec 2026, 4:05 pm". */
export function eventTimeLabel(iso: string): string {
  const parsed = new Date(iso);
  if (Number.isNaN(parsed.getTime())) return "Time not recorded";
  return new Intl.DateTimeFormat("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
    hour: "numeric",
    minute: "2-digit",
  }).format(parsed);
}

/** "2026-12-18" → "18 Dec". */
export function dateKeyToShortLabel(key: string): string {
  const [, month, day] = key.split("-");
  const monthIndex = Number(month) - 1;
  if (monthIndex < 0 || monthIndex > 11) return key;
  return `${Number(day)} ${MONTH_SHORT[monthIndex]}`;
}

/* ---------- Department mapping ---------- */

/** Default department for each report-form category. "Other" has none. */
export const CATEGORY_TO_DEPARTMENT: Record<CategoryId, DepartmentId | null> = {
  roads: "roads",
  garbage: "garbage",
  water: "water",
  streetlights: "streetlights",
  drainage: "drainage",
  infrastructure: "infrastructure",
  footpath: "footpath",
  other: null,
};

/** Fictional team labels used in the city map seeds → directory departments. */
const TEAM_TO_DEPARTMENT: Record<string, DepartmentId> = {
  "Roads team": "roads",
  "Sanitation team": "garbage",
  "Water works team": "water",
  "Public works team": "footpath",
  "Streetlighting team": "streetlights",
  "Drainage team": "drainage",
  "Parks team": "infrastructure",
};

export function departmentForCategoryLabel(
  label: string
): DepartmentId | null {
  const category = ISSUE_CATEGORIES.find((item) => item.label === label);
  return category ? CATEGORY_TO_DEPARTMENT[category.id] : null;
}

export function departmentName(id: DepartmentId | null): string | null {
  if (!id) return null;
  return DEPARTMENTS.find((item) => item.id === id)?.name ?? null;
}

/* ---------- Base records from the existing demo data ---------- */

const FALLBACK_MARKER_CATEGORY: MapCategoryId = "infrastructure";

function safeTimeline(value: unknown): TimelineStep[] {
  if (!Array.isArray(value)) return [];
  return value
    .filter(
      (step): step is TimelineStep =>
        typeof step === "object" &&
        step !== null &&
        typeof (step as TimelineStep).label === "string" &&
        typeof (step as TimelineStep).date === "string" &&
        typeof (step as TimelineStep).done === "boolean"
    )
    .map((step) => ({ ...step }));
}

function safeMedia(value: unknown): StoredMedia[] {
  if (!Array.isArray(value)) return [];
  return value.filter(
    (item): item is StoredMedia =>
      typeof item === "object" &&
      item !== null &&
      typeof (item as StoredMedia).name === "string" &&
      typeof (item as StoredMedia).size === "number"
  );
}

function fromMapIssue(issue: MapIssue): AuthorityComplaint {
  const departmentId =
    (issue.department && TEAM_TO_DEPARTMENT[issue.department]) ||
    departmentForCategoryLabel(issue.categoryLabel);
  return {
    id: issue.id,
    title: issue.title,
    description: issue.description,
    categoryId: issue.category,
    categoryLabel: issue.categoryLabel,
    area: issue.area,
    location: `${issue.area}, Jaipur`,
    reportedDate: issue.reportedDate,
    reportedDateKey: dateKeyFromLabel(issue.reportedDate),
    status: issue.status,
    severity: issue.severity,
    departmentId,
    coordinates: { lat: issue.lat, lng: issue.lng },
    media: [],
    isLocal: false,
    source: "map",
    timeline: issue.timeline.map((step) => ({ ...step })),
    resolvedDateKey: null,
    lastUpdate: "Fictional demo map record",
    baseStatus: issue.status,
    baseSeverity: issue.severity,
    baseDepartmentId: departmentId,
  };
}

function fromDemoComplaint(record: DemoComplaint): AuthorityComplaint {
  const category = ISSUE_CATEGORIES.find(
    (item) => item.label === record.category
  );
  const categoryId: MapCategoryId =
    category && category.id !== "other"
      ? category.id
      : FALLBACK_MARKER_CATEGORY;
  const area = record.location.split(",")[0]?.trim() || "Jaipur";
  const departmentId = departmentForCategoryLabel(record.category);
  return {
    id: record.id,
    title: record.title,
    description: record.description,
    categoryId,
    categoryLabel: category?.label ?? (record.category || "Other"),
    area,
    location: record.location,
    reportedDate: record.date,
    reportedDateKey: dateKeyFromLabel(record.date),
    status: trackingStatusFromComplaintStatus(record.status),
    severity: "medium",
    departmentId,
    coordinates: null,
    media: [],
    isLocal: false,
    source: "dashboard",
    timeline: safeTimeline(record.timeline),
    resolvedDateKey: null,
    lastUpdate: record.lastUpdate,
    baseStatus: trackingStatusFromComplaintStatus(record.status),
    baseSeverity: "medium",
    baseDepartmentId: departmentId,
  };
}

function fromLocalRecord(record: StoredComplaint): AuthorityComplaint {
  const safe = record as StoredComplaint & {
    address?: Partial<StoredComplaint["address"]>;
    severity?: string;
    timeline?: unknown;
    createdAt?: string;
    coordinates?: unknown;
  };
  const address =
    safe.address && typeof safe.address === "object" ? safe.address : undefined;
  const location =
    typeof record.location === "string" && record.location.trim()
      ? record.location.trim()
      : [address?.area, address?.city].filter(Boolean).join(", ") || "Jaipur";
  const area =
    (typeof address?.area === "string" && address.area.trim()) ||
    location.split(",")[0]?.trim() ||
    "Jaipur";

  const label =
    typeof record.category === "string" && record.category.trim()
      ? record.category
      : "Other";
  const known = ISSUE_CATEGORIES.find((item) => item.label === label);
  const categoryId: MapCategoryId =
    known && known.id !== "other" ? known.id : FALLBACK_MARKER_CATEGORY;

  const severity: SeverityId = ISSUE_SEVERITIES.some(
    (item) => item.id === safe.severity
  )
    ? (safe.severity as SeverityId)
    : "medium";

  const status = trackingStatusFromComplaintStatus(record.status);
  const createdAt = dateKeyFromIso(safe.createdAt);
  const reportedDate =
    typeof record.date === "string" && record.date.trim()
      ? record.date.trim()
      : (createdAt ?? "Date not recorded");

  let coordinates: GeoCoordinates | null = null;
  if (
    record.coordinates &&
    typeof record.coordinates.lat === "number" &&
    typeof record.coordinates.lng === "number"
  ) {
    coordinates = {
      lat: record.coordinates.lat,
      lng: record.coordinates.lng,
    };
  }

  const departmentId = departmentForCategoryLabel(label);

  return {
    id: record.id,
    title: typeof record.title === "string" ? record.title : "Untitled issue",
    description:
      typeof record.description === "string" && record.description.trim()
        ? record.description.trim()
        : "No description was saved with this complaint.",
    categoryId,
    categoryLabel: known?.label ?? label,
    area,
    location,
    reportedDate,
    reportedDateKey: dateKeyFromLabel(reportedDate) ?? createdAt,
    status,
    severity,
    departmentId,
    coordinates,
    media: safeMedia(record.media),
    isLocal: true,
    source: "local",
    timeline: safeTimeline(safe.timeline),
    resolvedDateKey: null,
    lastUpdate:
      typeof record.lastUpdate === "string" && record.lastUpdate.trim()
        ? record.lastUpdate
        : "Saved in this browser",
    baseStatus: status,
    baseSeverity: severity,
    baseDepartmentId: departmentId,
  };
}

/* ---------- Apply local demo authority updates ---------- */

function isRealDate(value: string | undefined): value is string {
  return Boolean(value && value.trim() && !/^pending$/i.test(value.trim()));
}

function latestEventIso(
  events: AuthorityEvent[],
  kind: AuthorityEventKind,
  values: string[]
): string | null {
  for (let index = events.length - 1; index >= 0; index -= 1) {
    const event = events[index];
    if (event.kind === kind && values.includes(event.value)) return event.at;
  }
  return null;
}

function buildAuthorityTimeline(
  base: AuthorityComplaint,
  status: AuthorityStatusId,
  departmentId: DepartmentId | null,
  events: AuthorityEvent[]
): TimelineStep[] {
  const findBase = (pattern: RegExp) =>
    base.timeline.find((step) => pattern.test(step.label));
  const submitted = findBase(/submit|report/i) ?? base.timeline[0];
  const baseAssigned = findBase(/assign/i);
  const baseWork = findBase(/work in progress|in progress|clean-?up|repair/i);
  const baseResolved = findBase(/resolv/i);

  const doneDate = (
    baseStep: TimelineStep | undefined,
    eventIsos: (string | null)[],
    fallbackDate: string
  ): string => {
    if (baseStep && baseStep.done && isRealDate(baseStep.date)) {
      return baseStep.date;
    }
    const iso = eventIsos.find((value): value is string => Boolean(value));
    if (iso) return dateLabelFromIso(iso);
    if (baseStep && isRealDate(baseStep.date)) return baseStep.date;
    return fallbackDate;
  };

  const name = departmentName(departmentId);
  const assigned = status !== "reported";
  const inProgress = status === "in_progress" || status === "resolved";
  const resolved = status === "resolved";

  return [
    {
      label: submitted?.label ?? "Issue reported (demo)",
      date: isRealDate(submitted?.date) ? submitted.date : base.reportedDate,
      done: true,
    },
    {
      label: name ? `Assigned to ${name}` : "Assigned to a department",
      date: assigned
        ? doneDate(baseAssigned, [
            departmentId
              ? latestEventIso(events, "department", [departmentId])
              : null,
            latestEventIso(events, "status", ["assigned"]),
            latestEventIso(events, "status", ["in_progress", "resolved"]),
          ], base.reportedDate)
        : "Pending",
      done: assigned,
    },
    {
      label: "Work in progress",
      date: inProgress
        ? doneDate(baseWork, [
            latestEventIso(events, "status", ["in_progress"]),
            latestEventIso(events, "status", ["resolved"]),
          ], base.reportedDate)
        : "Pending",
      done: inProgress,
    },
    {
      label: "Resolved",
      date: resolved
        ? doneDate(
            baseResolved,
            [latestEventIso(events, "status", ["resolved"])],
            base.reportedDate
          )
        : "Pending",
      done: resolved,
    },
  ];
}

function finalizeComplaint(
  base: AuthorityComplaint,
  override: AuthorityOverride | undefined
): AuthorityComplaint {
  if (!override) {
    const resolvedStep = base.timeline[3];
    return {
      ...base,
      resolvedDateKey:
        base.status === "resolved" && resolvedStep?.done
          ? dateKeyFromLabel(resolvedStep.date)
          : null,
    };
  }

  const events = Array.isArray(override.events) ? override.events : [];
  const status = override.status ?? base.status;
  const severity = override.severity ?? base.severity;
  const departmentId = override.departmentId ?? base.departmentId;
  const timeline = buildAuthorityTimeline(base, status, departmentId, events);
  const resolvedStep = timeline[3];
  const resolvedDateKey =
    status === "resolved" && resolvedStep.done
      ? dateKeyFromLabel(resolvedStep.date)
      : null;
  const lastEvent = events.length > 0 ? events[events.length - 1] : undefined;

  return {
    ...base,
    status,
    severity,
    departmentId,
    timeline,
    resolvedDateKey,
    lastUpdate: lastEvent
      ? `Demo authority action · ${lastEvent.text} · ${dateLabelFromIso(
          lastEvent.at
        )}`
      : base.lastUpdate,
  };
}

/**
 * Build the authority complaint list from local Task 04 records, the city map
 * demo issues and the seeded dashboard demo complaints. Duplicate IDs are
 * dropped so a complaint never appears twice.
 */
export function buildAuthorityComplaints(
  localRecords: StoredComplaint[],
  overrides: AuthorityOverrideMap
): AuthorityComplaint[] {
  const seen = new Set<string>();
  const result: AuthorityComplaint[] = [];

  const add = (base: AuthorityComplaint) => {
    if (seen.has(base.id)) return;
    seen.add(base.id);
    result.push(finalizeComplaint(base, overrides[base.id]));
  };

  localRecords.forEach((record) => {
    if (record && typeof record.id === "string" && record.id.trim()) {
      add(fromLocalRecord(record));
    }
  });
  DEMO_MAP_ISSUES.forEach((issue) => add(fromMapIssue(issue)));
  demoComplaints.forEach((record) => add(fromDemoComplaint(record)));

  return result;
}

/** Newest reported first, then complaint ID, so the table order is stable. */
export function sortAuthorityComplaints(
  complaints: AuthorityComplaint[]
): AuthorityComplaint[] {
  return [...complaints].sort(
    (a, b) =>
      (b.reportedDateKey ?? "").localeCompare(a.reportedDateKey ?? "") ||
      b.id.localeCompare(a.id)
  );
}

/* ---------- Dashboard statistics ---------- */

export type AuthorityStats = {
  total: number;
  pendingReview: number;
  assigned: number;
  inProgress: number;
  resolved: number;
  critical: number;
};

export function getAuthorityStats(
  complaints: AuthorityComplaint[]
): AuthorityStats {
  return {
    total: complaints.length,
    pendingReview: complaints.filter((item) => item.status === "reported")
      .length,
    assigned: complaints.filter((item) => item.status === "assigned").length,
    inProgress: complaints.filter((item) => item.status === "in_progress")
      .length,
    resolved: complaints.filter((item) => item.status === "resolved").length,
    critical: complaints.filter((item) => item.severity === "critical").length,
  };
}

/* ---------- Complaint trend (illustrative demo data) ---------- */

export const TREND_DAYS = 14;
/** The demo dataset is set in December 2026; the chart ends on this day. */
export const TREND_END_KEY = "2026-12-31";

export type TrendPoint = {
  dateKey: string;
  label: string;
  reported: number;
  resolved: number;
};

/**
 * Daily counts for the last 14 days, counted from the complaint dataset:
 *  - "reported" comes from the complaint's reported date
 *  - "resolved" comes from the resolved date in its timeline (or the demo
 *    authority update that marked it resolved)
 * Values are illustrative demo data and change with demo authority updates.
 */
export function getComplaintTrend(
  complaints: AuthorityComplaint[]
): TrendPoint[] {
  const [year, month, day] = TREND_END_KEY.split("-").map(Number);
  const end = Date.UTC(year, month - 1, day);
  const keys: string[] = [];
  for (let offset = TREND_DAYS - 1; offset >= 0; offset -= 1) {
    const date = new Date(end - offset * 86400000);
    keys.push(
      `${date.getUTCFullYear()}-${pad(date.getUTCMonth() + 1)}-${pad(
        date.getUTCDate()
      )}`
    );
  }

  const buckets = new Map<string, TrendPoint>(
    keys.map((key) => [
      key,
      { dateKey: key, label: dateKeyToShortLabel(key), reported: 0, resolved: 0 },
    ])
  );

  complaints.forEach((complaint) => {
    if (complaint.reportedDateKey) {
      const bucket = buckets.get(complaint.reportedDateKey);
      if (bucket) bucket.reported += 1;
    }
    if (complaint.status === "resolved" && complaint.resolvedDateKey) {
      const bucket = buckets.get(complaint.resolvedDateKey);
      if (bucket) bucket.resolved += 1;
    }
  });

  return keys.map((key) => buckets.get(key)!);
}

/* ---------- Category distribution ---------- */

export type CategoryDistributionRow = {
  id: string;
  label: string;
  color: string;
  icon: LucideIcon;
  count: number;
  percent: number;
};

export function getCategoryDistribution(
  complaints: AuthorityComplaint[]
): CategoryDistributionRow[] {
  const total = complaints.length;
  const countFor = (label: string) =>
    complaints.filter((item) => item.categoryLabel === label).length;

  const rows: CategoryDistributionRow[] = MAP_CATEGORIES.map((category) => {
    const count = countFor(category.label);
    return {
      id: category.id,
      label: category.label,
      color: category.color,
      icon:
        ISSUE_CATEGORIES.find((item) => item.label === category.label)?.icon ??
        Ellipsis,
      count,
      percent: total > 0 ? Math.round((count / total) * 100) : 0,
    };
  });

  // Local reports picked as "Other" are listed separately, never merged.
  const knownLabels = new Set(MAP_CATEGORIES.map((item) => item.label));
  const extraLabels = new Set<string>();
  complaints.forEach((item) => {
    if (!knownLabels.has(item.categoryLabel)) extraLabels.add(item.categoryLabel);
  });
  extraLabels.forEach((label) => {
    const count = countFor(label);
    rows.push({
      id: `other-${label.toLowerCase()}`,
      label,
      color: "#77817a",
      icon: Ellipsis,
      count,
      percent: total > 0 ? Math.round((count / total) * 100) : 0,
    });
  });

  return rows;
}

/* ---------- Area-wise overview ---------- */

export type AreaOverviewRow = {
  name: string;
  count: number;
  active: number;
  resolved: number;
  /** True for areas that share the highest complaint count. */
  highlighted: boolean;
};

export type AreaOverview = {
  rows: AreaOverviewRow[];
  highestCount: number;
};

export function getAreaOverview(
  complaints: AuthorityComplaint[]
): AreaOverview {
  const knownAreas = new Set<string>(CITY_AREAS);
  const counts = new Map<string, { count: number; active: number; resolved: number }>();
  CITY_AREAS.forEach((area) => {
    counts.set(area, { count: 0, active: 0, resolved: 0 });
  });
  const other = { count: 0, active: 0, resolved: 0 };

  complaints.forEach((item) => {
    const target = knownAreas.has(item.area) ? counts.get(item.area)! : other;
    target.count += 1;
    if (item.status === "resolved") target.resolved += 1;
    else target.active += 1;
  });

  const rows: AreaOverviewRow[] = CITY_AREAS.map((area) => {
    const value = counts.get(area)!;
    return { name: area, ...value, highlighted: false };
  });
  if (other.count > 0) {
    rows.push({ name: "Other local areas", ...other, highlighted: false });
  }

  const highestCount = rows.reduce((max, row) => Math.max(max, row.count), 0);
  rows.forEach((row) => {
    row.highlighted = highestCount > 0 && row.count === highestCount;
  });

  return { rows, highestCount };
}

/* ---------- Department performance ---------- */

export type DepartmentPerformanceRow = {
  id: DepartmentId;
  name: string;
  icon: LucideIcon;
  color: string;
  assigned: number;
  inProgress: number;
  resolved: number;
  /** Complaints still waiting to start (Reported or Assigned). */
  pending: number;
};

/**
 * Workload per department, counted from the effective assignment of each
 * complaint. Departments without assignments show zeros.
 */
export function getDepartmentPerformance(
  complaints: AuthorityComplaint[]
): DepartmentPerformanceRow[] {
  return DEPARTMENTS.map((department) => {
    const list = complaints.filter(
      (item) => item.departmentId === department.id
    );
    return {
      id: department.id,
      name: department.name,
      icon: department.icon,
      color: department.color,
      assigned: list.length,
      inProgress: list.filter((item) => item.status === "in_progress").length,
      resolved: list.filter((item) => item.status === "resolved").length,
      pending: list.filter(
        (item) => item.status === "reported" || item.status === "assigned"
      ).length,
    };
  });
}

/* ---------- Complaint option lists shared by the authority UI ---------- */

/** The seven civic categories plus "Other" when local reports use it. */
export function getCategoryOptions(
  complaints: AuthorityComplaint[]
): { id: string; label: string }[] {
  const options: { id: string; label: string }[] = MAP_CATEGORIES.map(
    (category) => ({ id: category.id, label: category.label })
  );
  const known = new Set(MAP_CATEGORIES.map((item) => item.label));
  if (complaints.some((item) => !known.has(item.categoryLabel))) {
    options.push({ id: "other", label: "Other" });
  }
  return options;
}
