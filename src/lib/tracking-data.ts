import type { ComplaintStatus } from "@/components/ui/Badge";
import type { MapStatusId, TimelineStep } from "@/lib/city-map-data";
import { demoComplaints, type DemoComplaint } from "@/lib/dashboard-data";
import {
  ISSUE_CATEGORIES,
  ISSUE_SEVERITIES,
  type CategoryId,
  type GeoCoordinates,
  type SeverityId,
  type StoredComplaint,
} from "@/lib/report-issue";

/**
 * View model for the "My Complaints" tracking page.
 *
 * It combines two sources without creating copies of either:
 *  - complaints saved in this browser by the report form (Task 04 store)
 *  - the three seeded demo complaints shown on the dashboard
 *
 * The five tracking stages are canonical. A stage is marked complete only
 * when the underlying record supports it (its status and timeline steps).
 * Seeded demo records have no timestamp for "Under Review", so that stage
 * shows no date instead of an invented one.
 */

export type TrackingStageId =
  | "submitted"
  | "review"
  | "assigned"
  | "in_progress"
  | "resolved";

export type TrackingStep = {
  id: TrackingStageId;
  label: string;
  description: string;
  state: "done" | "current" | "pending";
  /** Timestamp label for a completed stage, or null when the record has none. */
  date: string | null;
};

export type TrackedComplaint = {
  id: string;
  title: string;
  description: string;
  category: CategoryId;
  categoryLabel: string;
  area: string;
  location: string;
  submittedOn: string;
  /** Full date and time for complaints saved in this browser. */
  submittedAt: string | null;
  status: MapStatusId;
  severity: SeverityId;
  lastUpdate: string;
  timeline: TrackingStep[];
  /** True for complaints saved from the report form in this browser. */
  isLocal: boolean;
  coordinates: GeoCoordinates | null;
};

const STAGES: { id: TrackingStageId; label: string; description: string }[] = [
  {
    id: "submitted",
    label: "Complaint Submitted",
    description: "Your complaint has been successfully registered.",
  },
  {
    id: "review",
    label: "Under Review",
    description: "The complaint is waiting for review.",
  },
  {
    id: "assigned",
    label: "Assigned to Department",
    description: "The relevant department has been assigned.",
  },
  {
    id: "in_progress",
    label: "Work in Progress",
    description: "Action is being taken.",
  },
  {
    id: "resolved",
    label: "Resolved",
    description: "The reported issue has been resolved.",
  },
];

const COMPLAINT_TO_TRACKING: Record<ComplaintStatus, MapStatusId> = {
  submitted: "reported",
  under_review: "reported",
  assigned: "assigned",
  in_progress: "in_progress",
  resolved: "resolved",
  rejected: "reported",
};

export function trackingStatusFromComplaintStatus(
  status: string | undefined
): MapStatusId {
  if (status && status in COMPLAINT_TO_TRACKING) {
    return COMPLAINT_TO_TRACKING[status as ComplaintStatus];
  }
  return "reported";
}

function categoryForLabel(label: string): {
  id: CategoryId;
  label: string;
} {
  const match = ISSUE_CATEGORIES.find((item) => item.label === label);
  return match
    ? { id: match.id, label: match.label }
    : { id: "other", label: label || "Other" };
}

function safeTimeline(value: unknown): TimelineStep[] {
  if (!Array.isArray(value)) return [];
  return value.filter(
    (step): step is TimelineStep =>
      typeof step === "object" &&
      step !== null &&
      typeof (step as TimelineStep).label === "string" &&
      typeof (step as TimelineStep).date === "string" &&
      typeof (step as TimelineStep).done === "boolean"
  );
}

function findStep(timeline: TimelineStep[], pattern: RegExp) {
  return timeline.find((step) => pattern.test(step.label));
}

function doneStepDate(step: TimelineStep | undefined): string | null {
  if (!step || !step.done) return null;
  const date = step.date.trim();
  if (!date || /^pending$/i.test(date)) return null;
  return date;
}

export function formatSubmittedAt(iso: string | undefined): string | null {
  if (!iso) return null;
  const parsed = new Date(iso);
  if (Number.isNaN(parsed.getTime())) return null;
  return new Intl.DateTimeFormat("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
    hour: "numeric",
    minute: "2-digit",
  }).format(parsed);
}

type SourceComplaint = {
  id: string;
  title: string;
  description: string;
  categoryLabel: string;
  status: MapStatusId;
  date: string;
  location: string;
  area: string;
  severity: SeverityId;
  lastUpdate: string;
  timeline: TimelineStep[];
  isLocal: boolean;
  coordinates: GeoCoordinates | null;
  submittedAt: string | null;
};

function buildTimeline(source: SourceComplaint): TrackingStep[] {
  const { status, timeline } = source;

  const submittedStep = findStep(timeline, /submit/i);
  const assignedStep = findStep(timeline, /assign/i);
  const workStep = findStep(
    timeline,
    /work in progress|in progress|clean-?up|repair|construction/i
  );
  const resolvedStep = findStep(timeline, /resolv/i);

  const doneByStatus: Record<TrackingStageId, boolean> = {
    submitted: true,
    review: status !== "reported",
    assigned: status !== "reported",
    in_progress: status === "in_progress" || status === "resolved",
    resolved: status === "resolved",
  };

  const dates: Record<TrackingStageId, string | null> = {
    submitted: source.submittedAt ?? doneStepDate(submittedStep) ?? source.date,
    // The seeded demo records do not store a review timestamp.
    review: null,
    assigned: doneByStatus.assigned ? doneStepDate(assignedStep) : null,
    in_progress: doneByStatus.in_progress ? doneStepDate(workStep) : null,
    resolved: doneByStatus.resolved ? doneStepDate(resolvedStep) : null,
  };

  let currentTaken = false;

  return STAGES.map((stage) => {
    const done = doneByStatus[stage.id];
    let state: TrackingStep["state"];
    if (done) {
      state = "done";
    } else if (!currentTaken) {
      state = "current";
      currentTaken = true;
    } else {
      state = "pending";
    }
    return {
      ...stage,
      state,
      date: done ? dates[stage.id] : null,
    };
  });
}

function fromLocalRecord(record: StoredComplaint): TrackedComplaint {
  const safe = record as StoredComplaint & {
    address?: Partial<StoredComplaint["address"]>;
    createdAt?: string;
    timeline?: unknown;
    severity?: string;
    status?: string;
  };
  const address = safe.address && typeof safe.address === "object" ? safe.address : undefined;
  const location =
    typeof safe.location === "string" && safe.location.trim()
      ? safe.location.trim()
      : [address?.area, address?.city].filter(Boolean).join(", ") || "Jaipur";
  const area =
    (typeof address?.area === "string" && address.area.trim()) ||
    location.split(",")[0]?.trim() ||
    "Jaipur";
  const category = categoryForLabel(
    typeof safe.category === "string" ? safe.category : "Other"
  );
  const severity: SeverityId = ISSUE_SEVERITIES.some(
    (item) => item.id === safe.severity
  )
    ? (safe.severity as SeverityId)
    : "medium";
  const submittedAt = formatSubmittedAt(safe.createdAt);

  const source: SourceComplaint = {
    id: safe.id,
    title: safe.title,
    description:
      typeof safe.description === "string" && safe.description.trim()
        ? safe.description.trim()
        : "No description was saved with this complaint.",
    categoryLabel: category.label,
    status: trackingStatusFromComplaintStatus(safe.status),
    date: typeof safe.date === "string" ? safe.date : "",
    location,
    area,
    severity,
    lastUpdate:
      typeof safe.lastUpdate === "string" && safe.lastUpdate.trim()
        ? safe.lastUpdate
        : "Saved in this browser",
    timeline: safeTimeline(safe.timeline),
    isLocal: true,
    coordinates:
      safe.coordinates &&
      typeof safe.coordinates.lat === "number" &&
      typeof safe.coordinates.lng === "number"
        ? safe.coordinates
        : null,
    submittedAt,
  };

  return {
    ...source,
    category: category.id,
    submittedOn: source.date || submittedAt || "Date not recorded",
    timeline: buildTimeline(source),
  };
}

function fromDemoRecord(record: DemoComplaint): TrackedComplaint {
  const category = categoryForLabel(record.category);
  const area = record.location.split(",")[0]?.trim() || "Jaipur";

  const source: SourceComplaint = {
    id: record.id,
    title: record.title,
    description: record.description,
    categoryLabel: category.label,
    status: trackingStatusFromComplaintStatus(record.status),
    date: record.date,
    location: record.location,
    area,
    // The seeded dashboard demo records do not store a severity.
    severity: "medium",
    lastUpdate: record.lastUpdate,
    timeline: safeTimeline(record.timeline),
    isLocal: false,
    coordinates: null,
    submittedAt: null,
  };

  return {
    ...source,
    category: category.id,
    submittedOn: record.date,
    timeline: buildTimeline(source),
  };
}

/**
 * Build the tracking list from complaints saved in this browser and the
 * seeded demo complaints. Duplicate IDs are dropped so a record never
 * appears twice.
 */
export function buildTrackedComplaints(
  localRecords: StoredComplaint[]
): TrackedComplaint[] {
  const seen = new Set<string>();
  const result: TrackedComplaint[] = [];

  localRecords.forEach((record) => {
    if (seen.has(record.id)) return;
    seen.add(record.id);
    result.push(fromLocalRecord(record));
  });

  demoComplaints.forEach((record) => {
    if (seen.has(record.id)) return;
    seen.add(record.id);
    result.push(fromDemoRecord(record));
  });

  return result;
}
