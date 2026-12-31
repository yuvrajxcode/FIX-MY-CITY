"use client";

import { FilePlus2, Info, MapPin } from "lucide-react";
import { TrackingTimeline } from "@/components/complaints/TrackingTimeline";
import { MapStatusBadge, SeverityBadge } from "@/components/map/CivicBadges";
import { Badge } from "@/components/ui/Badge";
import { Button, ButtonLink } from "@/components/ui/Button";
import { Modal } from "@/components/ui/Modal";
import type { TrackedComplaint } from "@/lib/tracking-data";

type ComplaintDetailModalProps = {
  complaint: TrackedComplaint | null;
  onClose: () => void;
};

/** Detailed tracking view for one complaint: full details and progress timeline. */
export function ComplaintDetailModal({
  complaint,
  onClose,
}: ComplaintDetailModalProps) {
  return (
    <Modal
      open={complaint !== null}
      onClose={onClose}
      title={complaint ? complaint.title : "Complaint details"}
      description={
        complaint ? `${complaint.id} · Submitted ${complaint.submittedOn}` : undefined
      }
      size="lg"
      footer={
        complaint ? (
          <>
            <Button variant="outline" onClick={onClose}>
              Close
            </Button>
            {complaint.coordinates && (
              <ButtonLink
                href={`/dashboard/map?issue=${complaint.id}`}
                variant="outline"
                leftIcon={<MapPin className="size-4" aria-hidden="true" />}
              >
                View on City Map
              </ButtonLink>
            )}
            <ButtonLink
              href="/dashboard/report"
              leftIcon={<FilePlus2 className="size-4" aria-hidden="true" />}
            >
              Report New Issue
            </ButtonLink>
          </>
        ) : undefined
      }
    >
      {complaint && (
        <div className="flex flex-col gap-5">
          <div className="flex flex-wrap items-center gap-2">
            <MapStatusBadge status={complaint.status} />
            <SeverityBadge severity={complaint.severity} />
            {complaint.isLocal ? (
              <Badge variant="accent">Saved in this browser</Badge>
            ) : (
              <Badge variant="neutral">Demo record</Badge>
            )}
          </div>

          <div>
            <h3 className="text-xs font-bold uppercase tracking-[0.14em] text-brand/70">
              Description
            </h3>
            <p className="mt-2 whitespace-pre-line break-words text-sm leading-relaxed text-ink/80">
              {complaint.description}
            </p>
          </div>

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
            <div className="sm:col-span-2">
              <dt className="text-xs font-semibold text-muted">Location</dt>
              <dd className="mt-0.5 font-semibold text-ink">
                {complaint.location}
              </dd>
            </div>
            <div>
              <dt className="text-xs font-semibold text-muted">Submitted on</dt>
              <dd className="mt-0.5 font-semibold text-ink">
                {complaint.submittedAt ?? complaint.submittedOn}
              </dd>
            </div>
            <div>
              <dt className="text-xs font-semibold text-muted">Last update</dt>
              <dd className="mt-0.5 font-semibold text-ink">
                {complaint.lastUpdate}
              </dd>
            </div>
          </dl>

          <div>
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h3 className="text-xs font-bold uppercase tracking-[0.14em] text-brand/70">
                Progress timeline
              </h3>
              <Badge variant="neutral">
                {complaint.isLocal ? "Saved record" : "Demo record"}
              </Badge>
            </div>
            <p className="mt-1.5 text-[11px] leading-relaxed text-muted">
              Only stages supported by this record are shown as complete.
              {complaint.isLocal
                ? " Your submitted date and time come from this browser."
                : " Dates on demo records are illustrative demo information."}
            </p>
            <TrackingTimeline steps={complaint.timeline} />
          </div>

          <div className="flex items-start gap-2.5 rounded-2xl border border-line bg-brand-soft/50 p-4 text-xs leading-relaxed text-brand">
            <Info className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
            <p>
              {complaint.isLocal ? (
                <>
                  <span className="font-bold">Saved in this browser.</span> This
                  complaint is a demo record kept on this device. It has not
                  been sent to, reviewed by or processed by any municipal
                  authority.
                </>
              ) : (
                <>
                  <span className="font-bold">Fictional demo record.</span> This
                  complaint is an example for the hackathon preview. Its dates
                  and progress steps are not real municipal data.
                </>
              )}
            </p>
          </div>
        </div>
      )}
    </Modal>
  );
}
