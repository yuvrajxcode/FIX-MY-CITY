import type { ComplaintStatus } from "@/components/ui/Badge";
import {
  DEPARTMENTS,
  type DepartmentId,
} from "@/lib/cityconnect-data";
import { MAP_STATUSES, type TimelineStep } from "@/lib/city-map-data";
import {
  dateLabelFromIso,
  departmentForCategoryLabel,
  departmentName,
  type AuthorityComplaint,
  type AuthorityEvent,
  type AuthorityOverride,
  type AuthorityOverrideMap,
  type AuthorityStatusId,
} from "@/lib/authority-data";
import {
  ISSUE_SEVERITIES,
  getComplaints,
  patchStoredComplaint,
  type SeverityId,
} from "@/lib/report-issue";

/**
 * Local demo authority store.
 *
 * Authority-side updates (status, severity, department assignment) are saved
 * in this browser under "fmc-authority-updates", keyed by complaint ID, so
 * the original citizen complaint store is never rewritten or replaced.
 *
 * When a complaint was submitted from the report form in this browser, a
 * compatible status or severity update is also mirrored into the Task 04
 * store through patchStoredComplaint(), so citizen tracking stays in sync.
 *
 * Nothing here contacts a server, a municipal department or any government
 * database. Every change is a local demo action.
 */

const UPDATES_KEY = "fmc-authority-updates";

const EMPTY_UPDATES: AuthorityOverrideMap = {};

const statusIds = new Set<string>(MAP_STATUSES.map((item) => item.id));
const severityIds = new Set<string>(ISSUE_SEVERITIES.map((item) => item.id));
const departmentIds = new Set<string>(DEPARTMENTS.map((item) => item.id));

let updatesRaw: string | null | undefined = undefined;
let updatesCache: AuthorityOverrideMap = EMPTY_UPDATES;
const listeners = new Set<() => void>();

/* ---------- Status / severity helpers ---------- */

export function statusLabel(id: AuthorityStatusId): string {
  return MAP_STATUSES.find((item) => item.id === id)?.label ?? id;
}

export function severityLabel(id: SeverityId): string {
  return ISSUE_SEVERITIES.find((item) => item.id === id)?.label ?? id;
}

/* ---------- Parsing and sanitising ---------- */

function sanitizeEvent(value: unknown): AuthorityEvent | null {
  if (typeof value !== "object" || value === null) return null;
  const event = value as Record<string, unknown>;
  if (typeof event.at !== "string" || Number.isNaN(new Date(event.at).getTime())) {
    return null;
  }
  if (typeof event.value !== "string" || typeof event.text !== "string") {
    return null;
  }
  if (
    event.kind !== "status" &&
    event.kind !== "severity" &&
    event.kind !== "department"
  ) {
    return null;
  }
  return {
    at: event.at,
    kind: event.kind,
    value: event.value.slice(0, 80),
    text: event.text.slice(0, 160),
  };
}

function parseUpdates(raw: string | null): AuthorityOverrideMap {
  if (!raw) return EMPTY_UPDATES;
  try {
    const parsed: unknown = JSON.parse(raw);
    if (typeof parsed !== "object" || parsed === null || Array.isArray(parsed)) {
      return EMPTY_UPDATES;
    }
    const result: AuthorityOverrideMap = {};
    Object.entries(parsed as Record<string, unknown>).forEach(([id, value]) => {
      if (!id || id.length > 64) return;
      if (typeof value !== "object" || value === null || Array.isArray(value)) {
        return;
      }
      const item = value as Record<string, unknown>;
      const entry: AuthorityOverride = { events: [] };
      if (typeof item.status === "string" && statusIds.has(item.status)) {
        entry.status = item.status as AuthorityStatusId;
      }
      if (typeof item.severity === "string" && severityIds.has(item.severity)) {
        entry.severity = item.severity as SeverityId;
      }
      if (
        typeof item.departmentId === "string" &&
        departmentIds.has(item.departmentId)
      ) {
        entry.departmentId = item.departmentId as DepartmentId;
      }
      if (typeof item.updatedAt === "string") entry.updatedAt = item.updatedAt;
      if (Array.isArray(item.events)) {
        entry.events = item.events
          .map(sanitizeEvent)
          .filter((event): event is AuthorityEvent => event !== null)
          .slice(-30);
      }
      if (entry.status || entry.severity || entry.departmentId) {
        result[id] = entry;
      }
    });
    return Object.keys(result).length > 0 ? result : EMPTY_UPDATES;
  } catch {
    return EMPTY_UPDATES;
  }
}

/* ---------- Snapshot store (useSyncExternalStore compatible) ---------- */

export function getAuthorityUpdates(): AuthorityOverrideMap {
  if (typeof window === "undefined") return EMPTY_UPDATES;
  let raw: string | null = null;
  try {
    raw = window.localStorage.getItem(UPDATES_KEY);
  } catch {
    raw = null;
  }
  if (raw === updatesRaw) return updatesCache;
  updatesRaw = raw;
  updatesCache = parseUpdates(raw);
  return updatesCache;
}

export function getServerAuthorityUpdates(): AuthorityOverrideMap {
  return EMPTY_UPDATES;
}

export function subscribeAuthorityUpdates(onChange: () => void): () => void {
  listeners.add(onChange);
  window.addEventListener("storage", onChange);
  return () => {
    listeners.delete(onChange);
    window.removeEventListener("storage", onChange);
  };
}

function writeUpdates(next: AuthorityOverrideMap): void {
  try {
    const serialized = JSON.stringify(next);
    window.localStorage.setItem(UPDATES_KEY, serialized);
    updatesRaw = serialized;
  } catch {
    // Storage blocked: keep the changes in memory for this tab only.
    updatesRaw = null;
  }
  updatesCache = next;
  listeners.forEach((listener) => listener());
}

/* ---------- Mirroring compatible changes into the citizen store ---------- */

const CITIZEN_STATUS: Record<AuthorityStatusId, ComplaintStatus> = {
  reported: "submitted",
  assigned: "assigned",
  in_progress: "in_progress",
  resolved: "resolved",
};

function isRealDate(value: string | undefined): value is string {
  return Boolean(value && value.trim() && !/^pending$/i.test(value.trim()));
}

function citizenTimelineFor(
  status: AuthorityStatusId,
  department: string | null,
  updatedLabel: string,
  existing: TimelineStep[]
): TimelineStep[] {
  const find = (pattern: RegExp) =>
    existing.find((step) => pattern.test(step.label));
  const submitted = find(/submit/i);
  const assigned = find(/assign/i);
  const work = find(/work in progress|in progress/i);
  const resolved = find(/resolv/i);

  const dateFor = (
    step: TimelineStep | undefined,
    done: boolean,
    keepExisting: boolean
  ): string => {
    if (!done) return "Pending";
    if (keepExisting && step && step.done && isRealDate(step.date)) {
      return step.date;
    }
    return updatedLabel;
  };

  const isAssigned = status !== "reported";
  const isInProgress = status === "in_progress" || status === "resolved";
  const isResolved = status === "resolved";

  return [
    {
      label: submitted?.label ?? "Complaint submitted (demo)",
      date: isRealDate(submitted?.date) ? submitted.date : updatedLabel,
      done: true,
    },
    {
      label: department
        ? `Assigned to ${department}`
        : "Assigned to a department",
      date: dateFor(assigned, isAssigned, true),
      done: isAssigned,
    },
    {
      label: "Work in progress",
      date: dateFor(work, isInProgress, true),
      done: isInProgress,
    },
    {
      label: "Resolved",
      date: dateFor(resolved, isResolved, true),
      done: isResolved,
    },
  ];
}

function mirrorToCitizen(
  complaintId: string,
  input: {
    status?: AuthorityStatusId;
    statusChanged: boolean;
    severity?: SeverityId;
    department: string | null;
    updatedLabel: string;
  }
): void {
  const existing = getComplaints().find((record) => record.id === complaintId);
  if (!existing) return;

  const patch: Parameters<typeof patchStoredComplaint>[1] = {};
  if (input.severity) patch.severity = input.severity;
  if (input.status && input.statusChanged) {
    patch.status = CITIZEN_STATUS[input.status];
    patch.timeline = citizenTimelineFor(
      input.status,
      input.department,
      input.updatedLabel,
      Array.isArray(existing.timeline) ? existing.timeline : []
    );
    patch.lastUpdate = `Updated via demo authority workspace · ${input.updatedLabel}`;
  }
  if (Object.keys(patch).length > 0) {
    patchStoredComplaint(complaintId, patch);
  }
}

/* ---------- Demo authority actions ---------- */

export type AuthorityActionResult = {
  ok: boolean;
  error?: string;
  message?: string;
};

function persist(
  complaintId: string,
  current: AuthorityOverride | undefined,
  next: AuthorityOverride,
  events: AuthorityEvent[],
  at: string
): void {
  const all = getAuthorityUpdates();
  writeUpdates({
    ...all,
    [complaintId]: {
      ...next,
      events: [...(current?.events ?? []), ...events].slice(-30),
      updatedAt: at,
    },
  });
}

/**
 * Change the status of a complaint (demo authority action).
 * A complaint that is no longer "Reported" needs a department. If none is
 * assigned yet, the department that matches its category is assigned first.
 */
export function setAuthorityStatus(
  complaint: AuthorityComplaint,
  status: AuthorityStatusId
): AuthorityActionResult {
  if (!statusIds.has(status)) {
    return { ok: false, error: "Choose a valid status." };
  }
  if (complaint.status === status) {
    return {
      ok: false,
      error: `This complaint is already marked ${statusLabel(status)}.`,
    };
  }

  const current = getAuthorityUpdates()[complaint.id];
  const next: AuthorityOverride = { ...(current ?? { events: [] }) };
  const events: AuthorityEvent[] = [];
  const at = new Date().toISOString();
  const label = dateLabelFromIso(at);

  let departmentId = complaint.departmentId;
  let extra = "";
  if (status !== "reported" && !departmentId) {
    const fallback = departmentForCategoryLabel(complaint.categoryLabel);
    if (!fallback) {
      return {
        ok: false,
        error:
          "No department matches this category. Assign a department first, then update the status.",
      };
    }
    departmentId = fallback;
    next.departmentId = fallback;
    const name = departmentName(fallback) ?? fallback;
    events.push({
      at,
      kind: "department",
      value: fallback,
      text: `Assigned to ${name}`,
    });
    extra = ` Assigned to ${name}.`;
  }

  next.status = status;
  events.push({
    at,
    kind: "status",
    value: status,
    text: `Status changed to ${statusLabel(status)}`,
  });
  persist(complaint.id, current, next, events, at);

  mirrorToCitizen(complaint.id, {
    status,
    statusChanged: true,
    department: departmentName(departmentId),
    updatedLabel: label,
  });

  return {
    ok: true,
    message: `Status updated to ${statusLabel(status)}.${extra} This demo authority action is saved in this browser only.`,
  };
}

/** Change the severity of a complaint (demo authority action). */
export function setAuthoritySeverity(
  complaint: AuthorityComplaint,
  severity: SeverityId
): AuthorityActionResult {
  if (!severityIds.has(severity)) {
    return { ok: false, error: "Choose a valid severity level." };
  }
  if (complaint.severity === severity) {
    return {
      ok: false,
      error: `Severity is already ${severityLabel(severity)}.`,
    };
  }

  const current = getAuthorityUpdates()[complaint.id];
  const at = new Date().toISOString();
  const label = dateLabelFromIso(at);
  persist(
    complaint.id,
    current,
    { ...(current ?? { events: [] }), severity },
    [
      {
        at,
        kind: "severity",
        value: severity,
        text: `Severity changed to ${severityLabel(severity)}`,
      },
    ],
    at
  );

  mirrorToCitizen(complaint.id, {
    statusChanged: false,
    severity,
    department: departmentName(complaint.departmentId),
    updatedLabel: label,
  });

  return {
    ok: true,
    message: `Severity updated to ${severityLabel(severity)}. This demo authority action is saved in this browser only.`,
  };
}

/**
 * Assign a department to a complaint (demo authority action).
 * Empty or unknown departments are rejected. A complaint that is still
 * "Reported" moves to "Assigned" when a department is assigned.
 */
export function assignAuthorityDepartment(
  complaint: AuthorityComplaint,
  departmentId: DepartmentId | ""
): AuthorityActionResult {
  if (!departmentId) {
    return { ok: false, error: "Select a department to assign." };
  }
  if (!departmentIds.has(departmentId)) {
    return { ok: false, error: "Select a valid department to assign." };
  }
  const name = departmentName(departmentId) ?? departmentId;
  if (complaint.departmentId === departmentId) {
    return {
      ok: false,
      error: `This complaint is already assigned to ${name}.`,
    };
  }

  const current = getAuthorityUpdates()[complaint.id];
  const next: AuthorityOverride = { ...(current ?? { events: [] }) };
  const events: AuthorityEvent[] = [];
  const at = new Date().toISOString();
  const label = dateLabelFromIso(at);

  next.departmentId = departmentId;
  events.push({
    at,
    kind: "department",
    value: departmentId,
    text: `Assigned to ${name}`,
  });

  let autoAssignedStatus = false;
  if (complaint.status === "reported") {
    next.status = "assigned";
    autoAssignedStatus = true;
    events.push({
      at,
      kind: "status",
      value: "assigned",
      text: "Status changed to Assigned",
    });
  }

  persist(complaint.id, current, next, events, at);

  if (autoAssignedStatus) {
    mirrorToCitizen(complaint.id, {
      status: "assigned",
      statusChanged: true,
      department: name,
      updatedLabel: label,
    });
  }

  return {
    ok: true,
    message: `Assigned to ${name}.${
      autoAssignedStatus ? " Status set to Assigned." : ""
    } This demo authority action is saved in this browser only.`,
  };
}
