"use client";

import { motion, useReducedMotion } from "framer-motion";
import {
  Check,
  ClipboardList,
  FilePlus2,
  LayoutDashboard,
  TriangleAlert,
} from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import { Button, ButtonLink } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import {
  ISSUE_SEVERITIES,
  type StoredComplaint,
} from "@/lib/report-issue";

type SubmitSuccessProps = {
  complaint: StoredComplaint;
  onReportAnother: () => void;
};

function formatSubmittedAt(iso: string) {
  return new Intl.DateTimeFormat("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
    hour: "numeric",
    minute: "2-digit",
  }).format(new Date(iso));
}

export function SubmitSuccess({
  complaint,
  onReportAnother,
}: SubmitSuccessProps) {
  const reduce = useReducedMotion();
  const severity = ISSUE_SEVERITIES.find(
    (item) => item.id === complaint.severity
  );
  const address = complaint.address;

  return (
    <motion.div
      initial={reduce ? false : { opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: reduce ? 0 : 0.35, ease: [0.22, 1, 0.36, 1] }}
      className="mx-auto w-full max-w-3xl"
    >
      <Card className="overflow-hidden">
        {/* Header */}
        <div className="relative bg-brand px-6 py-8 text-center text-white sm:px-10 sm:py-10">
          <span className="mx-auto flex size-16 items-center justify-center rounded-full bg-accent text-brand-deep shadow-lift">
            <Check className="size-8" strokeWidth={3} aria-hidden="true" />
          </span>
          <Badge variant="accent" className="mt-4">
            Demo submission · saved in this browser
          </Badge>
          <h2 className="mt-4 text-2xl font-extrabold tracking-tight sm:text-3xl">
            Complaint registered
          </h2>
          <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-white/75">
            Your report is saved as a demo record. Note the complaint ID below
            to track it.
          </p>
          <div className="mx-auto mt-6 w-full max-w-sm rounded-2xl border border-white/15 bg-white/[0.07] px-5 py-4">
            <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-white/55">
              Complaint ID
            </p>
            <p className="mt-1 break-all font-mono text-2xl font-extrabold tracking-wide text-accent sm:text-[28px]">
              {complaint.id}
            </p>
          </div>
        </div>

        {/* Summary */}
        <div className="flex flex-col gap-6 p-5 sm:p-8">
          <section aria-labelledby="submitted-summary-heading">
            <h3
              id="submitted-summary-heading"
              className="text-xs font-bold uppercase tracking-[0.14em] text-brand/70"
            >
              Submitted summary
            </h3>
            <dl className="mt-3 grid gap-x-6 gap-y-4 rounded-2xl border border-line bg-ivory/50 p-4 text-sm sm:grid-cols-2 sm:p-5">
              <div className="sm:col-span-2">
                <dt className="text-xs font-semibold text-muted">
                  Issue title
                </dt>
                <dd className="mt-0.5 break-words text-[15px] font-bold text-ink">
                  {complaint.title}
                </dd>
              </div>
              <div>
                <dt className="text-xs font-semibold text-muted">Category</dt>
                <dd className="mt-1">
                  <Badge variant="brand">{complaint.category}</Badge>
                </dd>
              </div>
              <div>
                <dt className="text-xs font-semibold text-muted">Severity</dt>
                <dd className="mt-1">
                  {severity && (
                    <Badge variant={severity.badge} dot>
                      {severity.label}
                    </Badge>
                  )}
                </dd>
              </div>
              <div className="sm:col-span-2">
                <dt className="text-xs font-semibold text-muted">
                  Description
                </dt>
                <dd className="mt-0.5 whitespace-pre-line break-words text-sm leading-relaxed text-ink/85">
                  {complaint.description}
                </dd>
              </div>
              <div className="sm:col-span-2">
                <dt className="text-xs font-semibold text-muted">Location</dt>
                <dd className="mt-0.5 break-words font-semibold text-ink">
                  {address.fullAddress}, {address.area}, {address.city} –{" "}
                  {address.pinCode}
                </dd>
                {address.landmark && (
                  <dd className="mt-0.5 text-xs text-muted">
                    Landmark: {address.landmark}
                  </dd>
                )}
                {complaint.coordinates && (
                  <dd className="mt-1 font-mono text-xs text-muted">
                    Browser location: Lat{" "}
                    {complaint.coordinates.lat.toFixed(5)}, Lng{" "}
                    {complaint.coordinates.lng.toFixed(5)} (not verified)
                  </dd>
                )}
              </div>
              <div>
                <dt className="text-xs font-semibold text-muted">
                  Public access impact
                </dt>
                <dd className="mt-0.5 font-semibold text-ink">
                  {complaint.publicAccessImpact
                    ? "Yes, affects public access or pedestrian movement"
                    : "Not reported"}
                </dd>
              </div>
              <div>
                <dt className="text-xs font-semibold text-muted">
                  Attachments
                </dt>
                <dd className="mt-0.5 font-semibold text-ink">
                  {complaint.media.length > 0
                    ? `${complaint.media.length} ${
                        complaint.media.length === 1 ? "file" : "files"
                      }`
                    : "None"}
                </dd>
                {complaint.media.length > 0 && (
                  <dd className="mt-0.5 break-words text-xs text-muted">
                    {complaint.media.map((item) => item.name).join(", ")}
                  </dd>
                )}
              </div>
              <div className="sm:col-span-2">
                <dt className="text-xs font-semibold text-muted">
                  Submitted on
                </dt>
                <dd className="mt-0.5 font-semibold text-ink">
                  {formatSubmittedAt(complaint.createdAt)}
                </dd>
              </div>
            </dl>
          </section>

          {/* Demo notice */}
          <div className="flex items-start gap-2.5 rounded-2xl border border-warning/20 bg-warning-soft/60 p-4 text-xs leading-relaxed text-warning">
            <TriangleAlert
              className="mt-0.5 size-4 shrink-0"
              aria-hidden="true"
            />
            <p>
              <span className="font-bold">Demo only.</span> This complaint is
              stored in this browser. It has not been sent to or processed by
              any municipal authority.
            </p>
          </div>

          {/* Actions */}
          <div className="flex flex-col gap-2.5 sm:flex-row sm:flex-wrap">
            <ButtonLink
              href="/dashboard/complaints"
              leftIcon={<ClipboardList className="size-4" aria-hidden="true" />}
            >
              Track My Complaint
            </ButtonLink>
            <ButtonLink
              href="/dashboard"
              variant="outline"
              leftIcon={
                <LayoutDashboard className="size-4" aria-hidden="true" />
              }
            >
              Go to Dashboard
            </ButtonLink>
            <Button
              variant="ghost"
              onClick={onReportAnother}
              leftIcon={<FilePlus2 className="size-4" aria-hidden="true" />}
            >
              Report Another Issue
            </Button>
          </div>
        </div>
      </Card>
    </motion.div>
  );
}
