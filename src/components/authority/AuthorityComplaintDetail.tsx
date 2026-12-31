"use client";

import {
  ArrowUpRight,
  CircleAlert,
  CircleCheck,
  Clock,
  FileImage,
  FileVideo,
  History,
  Info,
  MapPin,
  ShieldAlert,
} from "lucide-react";
import { useState, useSyncExternalStore } from "react";
import { MapStatusBadge, SeverityBadge } from "@/components/map/CivicBadges";
import { Badge } from "@/components/ui/Badge";
import { Button, ButtonLink } from "@/components/ui/Button";
import { FilterChip } from "@/components/ui/FilterChip";
import { Field, Select } from "@/components/ui/FormField";
import { Modal } from "@/components/ui/Modal";
import {
  eventTimeLabel,
  type AuthorityComplaint,
  type AuthorityStatusId,
} from "@/lib/authority-data";
import {
  assignAuthorityDepartment,
  getAuthorityUpdates,
  getServerAuthorityUpdates,
  setAuthoritySeverity,
  setAuthorityStatus,
  severityLabel,
  subscribeAuthorityUpdates,
} from "@/lib/authority-store";
import { DEPARTMENTS, type DepartmentId } from "@/lib/cityconnect-data";
import { MAP_STATUSES } from "@/lib/city-map-data";
import {
  ISSUE_SEVERITIES,
  formatFileSize,
  type SeverityId,
} from "@/lib/report-issue";

const SOURCE_LABEL: Record<AuthorityComplaint["source"], string> = {
  map: "Demo map record",
  dashboard: "Demo dashboard record",
  local: "Saved in this browser",
};

type Feedback = { tone: "success" | "error"; text: string } | null;

function DetailContent({ complaint }: { complaint: AuthorityComplaint }) {
  const overrides = useSyncExternalStore(
    subscribeAuthorityUpdates,
    getAuthorityUpdates,
    getServerAuthorityUpdates
  );
  const events = overrides[complaint.id]?.events ?? [];

  const [statusDraft, setStatusDraft] = useState<string>(complaint.status);
  const [departmentDraft, setDepartmentDraft] = useState<string>(
    complaint.departmentId ?? ""
  );
  const [feedback, setFeedback] = useState<Feedback>(null);

  const statusChanged = statusDraft !== complaint.status;
  const departmentChanged =
    departmentDraft !== (complaint.departmentId ?? "");

  const applyResult = (result: {
    ok: boolean;
    error?: string;
    message?: string;
  }) => {
    setFeedback({
      tone: result.ok ? "success" : "error",
      text: result.ok
        ? (result.message ?? "Saved in this browser.")
        : (result.error ?? "This action could not be completed."),
    });
  };

  const updateStatus = () => {
    if (!statusDraft) return;
    applyResult(
      setAuthorityStatus(complaint, statusDraft as AuthorityStatusId)
    );
  };

  const updateSeverity = (severity: SeverityId) => {
    applyResult(setAuthoritySeverity(complaint, severity));
  };

  const updateDepartment = () => {
    applyResult(
      assignAuthorityDepartment(
        complaint,
        departmentDraft as DepartmentId | ""
      )
    );
  };

  const departmentLabel =
    DEPARTMENTS.find((item) => item.id === complaint.departmentId)?.name ??
    "Not assigned";

  return (
    <div className="flex flex-col gap-5">
      <div className="flex flex-wrap items-center gap-2">
        <MapStatusBadge status={complaint.status} />
        <SeverityBadge severity={complaint.severity} />
        <Badge variant={complaint.isLocal ? "accent" : "neutral"}>
          {SOURCE_LABEL[complaint.source]}
        </Badge>
      </div>

      {/* Description */}
      <div>
        <h3 className="text-xs font-bold uppercase tracking-[0.14em] text-brand/70">
          Description
        </h3>
        <p className="mt-2 whitespace-pre-line break-words text-sm leading-relaxed text-ink/80">
          {complaint.description}
        </p>
      </div>

      {/* Details */}
      <dl className="grid gap-x-5 gap-y-3.5 rounded-2xl border border-line bg-ivory/60 p-4 text-sm sm:grid-cols-2">
        <div>
          <dt className="text-xs font-semibold text-muted">Complaint ID</dt>
          <dd className="mt-0.5 break-all font-mono text-xs font-semibold text-ink">
            {complaint.id}
          </dd>
        </div>
        <div>
          <dt className="text-xs font-semibold text-muted">Category</dt>
          <dd className="mt-0.5 font-semibold text-ink">
            {complaint.categoryLabel}
          </dd>
        </div>
        <div>
          <dt className="text-xs font-semibold text-muted">Severity</dt>
          <dd className="mt-1">
            <SeverityBadge
              severity={complaint.severity}
              className="px-2 py-0.5 text-[11px]"
            />
          </dd>
        </div>
        <div>
          <dt className="text-xs font-semibold text-muted">Current status</dt>
          <dd className="mt-1">
            <MapStatusBadge
              status={complaint.status}
              className="px-2 py-0.5 text-[11px]"
            />
          </dd>
        </div>
        <div>
          <dt className="text-xs font-semibold text-muted">
            Assigned department
          </dt>
          <dd
            className={`mt-0.5 font-semibold ${
              complaint.departmentId ? "text-ink" : "text-muted"
            }`}
          >
            {departmentLabel}
          </dd>
        </div>
        <div>
          <dt className="text-xs font-semibold text-muted">Reported date</dt>
          <dd className="mt-0.5 font-semibold text-ink">
            {complaint.reportedDate}
          </dd>
        </div>
        <div className="sm:col-span-2">
          <dt className="text-xs font-semibold text-muted">Location</dt>
          <dd className="mt-0.5 flex items-start gap-1.5 font-semibold text-ink">
            <MapPin className="mt-0.5 size-4 shrink-0 text-brand" aria-hidden="true" />
            <span>
              {complaint.location}
              {complaint.isLocal &&
                complaint.location === complaint.area && (
                  <span className="block text-xs font-normal text-muted">
                    Area stated in the saved complaint.
                  </span>
                )}
            </span>
          </dd>
        </div>
        <div className="sm:col-span-2">
          <dt className="text-xs font-semibold text-muted">Last update</dt>
          <dd className="mt-0.5 font-semibold text-ink">
            {complaint.lastUpdate}
          </dd>
        </div>
      </dl>

      {/* Media metadata */}
      <div>
        <h3 className="text-xs font-bold uppercase tracking-[0.14em] text-brand/70">
          Media metadata
        </h3>
        {complaint.media.length > 0 ? (
          <>
            <ul className="mt-2.5 flex flex-col gap-2">
              {complaint.media.map((file, index) => {
                const Icon = file.kind === "video" ? FileVideo : FileImage;
                return (
                  <li
                    key={`${file.name}-${index}`}
                    className="flex items-center gap-2.5 rounded-xl border border-line bg-surface px-3 py-2"
                  >
                    <Icon
                      className="size-4 shrink-0 text-brand"
                      aria-hidden="true"
                    />
                    <span className="min-w-0 flex-1 truncate text-sm font-semibold text-ink">
                      {file.name}
                    </span>
                    <span className="shrink-0 text-xs text-muted">
                      {file.kind === "video" ? "Video" : "Image"} ·{" "}
                      {formatFileSize(file.size)}
                    </span>
                  </li>
                );
              })}
            </ul>
            <p className="mt-2 text-[11px] leading-relaxed text-muted">
              Only file details saved with the complaint are listed. The file
              itself stays on the device that submitted it, so no preview is
              loaded here.
            </p>
          </>
        ) : (
          <p className="mt-2 text-sm text-muted">
            {complaint.isLocal
              ? "No media files were saved with this complaint."
              : "No media files are attached to this demo record."}
          </p>
        )}
      </div>

      {/* Progress timeline */}
      <div>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h3 className="text-xs font-bold uppercase tracking-[0.14em] text-brand/70">
            Progress timeline
          </h3>
          <Badge variant="neutral">Demo record</Badge>
        </div>
        <ol className="mt-3 flex flex-col">
          {complaint.timeline.map((step, index) => (
            <li key={step.label} className="relative flex gap-3 pb-4 last:pb-0">
              {index < complaint.timeline.length - 1 && (
                <span
                  aria-hidden="true"
                  className={`absolute left-[11px] top-6 h-[calc(100%-12px)] w-px ${
                    step.done && complaint.timeline[index + 1].done
                      ? "bg-brand/30"
                      : "bg-line"
                  }`}
                />
              )}
              <span
                className={`relative flex size-6 shrink-0 items-center justify-center rounded-full border ${
                  step.done
                    ? "border-brand bg-brand text-accent"
                    : "border-line-strong bg-surface text-muted"
                }`}
              >
                {step.done ? (
                  <CircleCheck className="size-3.5" aria-hidden="true" />
                ) : (
                  <Clock className="size-3" aria-hidden="true" />
                )}
              </span>
              <div className="min-w-0 pt-0.5">
                <p
                  className={`text-sm font-semibold ${
                    step.done ? "text-ink" : "text-muted"
                  }`}
                >
                  {step.label}
                </p>
                <p className="text-xs text-muted">{step.date}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>

      {/* Demo authority actions */}
      <section
        aria-labelledby="authority-actions-heading"
        className="rounded-2xl border border-line bg-ivory/60 p-4 sm:p-5"
      >
        <div className="flex flex-wrap items-start justify-between gap-2">
          <div className="flex items-start gap-2.5">
            <span className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-brand text-accent">
              <ShieldAlert className="size-4" aria-hidden="true" />
            </span>
            <div>
              <h3
                id="authority-actions-heading"
                className="text-sm font-extrabold tracking-tight text-ink"
              >
                Authority demo actions
              </h3>
              <p className="mt-0.5 text-xs leading-relaxed text-muted">
                Update the status, severity or department for this demo
                complaint.
              </p>
            </div>
          </div>
          <Badge variant="accent" className="shrink-0">
            Saved in this browser only
          </Badge>
        </div>

        <div className="mt-4 flex flex-col gap-4">
          {/* Status */}
          <div className="grid gap-2.5 sm:grid-cols-[minmax(0,1fr)_auto] sm:items-end">
            <Field label="Complaint status" htmlFor="authority-status-select">
              <Select
                id="authority-status-select"
                value={statusDraft}
                onChange={(event) => {
                  setStatusDraft(event.target.value);
                  setFeedback(null);
                }}
              >
                {MAP_STATUSES.map((item) => (
                  <option key={item.id} value={item.id}>
                    {item.label}
                  </option>
                ))}
              </Select>
            </Field>
            <Button
              size="md"
              onClick={updateStatus}
              disabled={!statusChanged}
              className="w-full sm:w-auto"
            >
              Update Status
            </Button>
          </div>

          {/* Department */}
          <div className="grid gap-2.5 sm:grid-cols-[minmax(0,1fr)_auto] sm:items-end">
            <Field label="Assign department" htmlFor="authority-department-select">
              <Select
                id="authority-department-select"
                value={departmentDraft}
                onChange={(event) => {
                  setDepartmentDraft(event.target.value);
                  setFeedback(null);
                }}
              >
                <option value="">Select a department</option>
                {DEPARTMENTS.map((department) => (
                  <option key={department.id} value={department.id}>
                    {department.name}
                  </option>
                ))}
              </Select>
            </Field>
            <Button
              size="md"
              variant="outline"
              onClick={updateDepartment}
              disabled={!departmentDraft || !departmentChanged}
              className="w-full sm:w-auto"
            >
              Assign Department
            </Button>
          </div>

          {/* Severity */}
          <div>
            <p id="authority-severity-label" className="text-sm font-semibold text-ink">
              Priority / severity
            </p>
            <div
              role="group"
              aria-labelledby="authority-severity-label"
              className="mt-1.5 flex flex-wrap gap-2"
            >
              {ISSUE_SEVERITIES.map((item) => (
                <FilterChip
                  key={item.id}
                  active={complaint.severity === item.id}
                  onClick={() => updateSeverity(item.id)}
                  icon={
                    <span
                      aria-hidden="true"
                      className={`size-2 rounded-full ${item.dot}`}
                    />
                  }
                >
                  {item.label}
                  {complaint.severity === item.id && (
                    <span className="sr-only"> (current)</span>
                  )}
                </FilterChip>
              ))}
            </div>
            <p className="mt-1.5 text-xs text-muted">
              Current severity: {severityLabel(complaint.severity)}. Severity
              changes only when you pick a level here.
            </p>
          </div>

          {/* Feedback */}
          <div aria-live="polite">
            {feedback && (
              <div
                role={feedback.tone === "error" ? "alert" : "status"}
                className={`flex items-start gap-2.5 rounded-xl border p-3 text-xs leading-relaxed ${
                  feedback.tone === "success"
                    ? "border-success/20 bg-success-soft text-success"
                    : "border-danger/20 bg-danger-soft text-danger"
                }`}
              >
                {feedback.tone === "success" ? (
                  <CircleCheck
                    className="mt-0.5 size-4 shrink-0"
                    aria-hidden="true"
                  />
                ) : (
                  <CircleAlert
                    className="mt-0.5 size-4 shrink-0"
                    aria-hidden="true"
                  />
                )}
                <p className="font-semibold">{feedback.text}</p>
              </div>
            )}
          </div>

          <p className="flex items-start gap-2 text-[11px] leading-relaxed text-muted">
            <Info className="mt-0.5 size-3.5 shrink-0 text-brand" aria-hidden="true" />
            <span>
              Demo only. These actions are saved in this browser and are not
              sent to any municipal department, government office or real
              complaint system.
              {complaint.isLocal
                ? " Because this complaint was submitted from the report form in this browser, matching status and severity changes also appear on the citizen tracking page."
                : ""}
            </span>
          </p>
        </div>
      </section>

      {/* Authority demo activity */}
      <div>
        <h3 className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-brand/70">
          <History className="size-3.5" aria-hidden="true" />
          Authority demo activity
        </h3>
        {events.length > 0 ? (
          <ul className="mt-2.5 flex flex-col gap-2">
            {[...events].reverse().map((event, index) => (
              <li
                key={`${event.at}-${event.kind}-${index}`}
                className="flex flex-col gap-0.5 rounded-xl border border-line bg-surface px-3 py-2"
              >
                <span className="text-[13px] font-semibold text-ink">
                  {event.text}
                </span>
                <span className="text-[11px] text-muted">
                  Demo authority action · {eventTimeLabel(event.at)}
                </span>
              </li>
            ))}
          </ul>
        ) : (
          <p className="mt-2 text-xs text-muted">
            No demo authority updates have been saved for this complaint yet.
          </p>
        )}
      </div>
    </div>
  );
}

type AuthorityComplaintDetailProps = {
  complaint: AuthorityComplaint | null;
  onClose: () => void;
  /** Where the detail view was opened from, so the footer link is useful. */
  context: "complaints" | "map";
};

/** Authority-side detail view with status, severity and assignment controls. */
export function AuthorityComplaintDetail({
  complaint,
  onClose,
  context,
}: AuthorityComplaintDetailProps) {
  return (
    <Modal
      open={complaint !== null}
      onClose={onClose}
      title={complaint ? complaint.title : "Complaint details"}
      description={
        complaint
          ? `${complaint.id} · ${complaint.categoryLabel} · ${complaint.location}`
          : undefined
      }
      size="lg"
      footer={
        complaint ? (
          <>
            <Button variant="outline" onClick={onClose}>
              Close
            </Button>
            {context === "map" ? (
              <ButtonLink
                href={`/authority/complaints?complaint=${complaint.id}`}
                leftIcon={<ArrowUpRight className="size-4" aria-hidden="true" />}
              >
                Open in Complaints
              </ButtonLink>
            ) : complaint.coordinates ? (
              <ButtonLink
                href={`/authority/map?complaint=${complaint.id}`}
                leftIcon={<MapPin className="size-4" aria-hidden="true" />}
              >
                Open on Authority Map
              </ButtonLink>
            ) : undefined}
          </>
        ) : undefined
      }
    >
      {complaint && <DetailContent key={complaint.id} complaint={complaint} />}
    </Modal>
  );
}
