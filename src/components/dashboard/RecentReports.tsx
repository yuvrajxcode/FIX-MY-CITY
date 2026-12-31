"use client";

import {
  Accessibility,
  ArrowRight,
  Building2,
  CalendarDays,
  ChevronRight,
  CircleCheck,
  Clock,
  Construction,
  Droplets,
  Ellipsis,
  Lightbulb,
  MapPin,
  Trash2,
  Waves,
  type LucideIcon,
} from "lucide-react";
import { useState, useSyncExternalStore } from "react";
import { Badge, StatusBadge } from "@/components/ui/Badge";
import { Button, ButtonLink } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Modal } from "@/components/ui/Modal";
import { demoComplaints, type DemoComplaint } from "@/lib/dashboard-data";
import {
  getComplaints,
  getServerComplaints,
  subscribeComplaints,
} from "@/lib/report-issue";

const categoryIcons: Record<string, LucideIcon> = {
  "Road & Potholes": Construction,
  "Garbage & Sanitation": Trash2,
  "Water Leakage": Droplets,
  Streetlights: Lightbulb,
  "Drainage & Sewage": Waves,
  "Public Infrastructure": Building2,
  "Footpath & Accessibility": Accessibility,
  Other: Ellipsis,
};

export function RecentReports() {
  const [selected, setSelected] = useState<DemoComplaint | null>(null);
  // Demo complaints submitted from the report form in this browser.
  const localComplaints = useSyncExternalStore(
    subscribeComplaints,
    getComplaints,
    getServerComplaints
  );
  const reports: DemoComplaint[] = [...localComplaints, ...demoComplaints];

  return (
    <>
      <Card className="flex h-full flex-col">
        <div className="flex flex-wrap items-start justify-between gap-3 border-b border-line p-5 sm:p-6">
          <div>
            <h2 className="text-lg font-extrabold tracking-tight text-ink">
              Your Recent Reports
            </h2>
            <p className="mt-1 text-sm text-muted">
              A quick look at the issues you have submitted.
            </p>
          </div>
          <div className="flex items-center gap-2">
            <Badge variant="neutral">Demo data</Badge>
            <ButtonLink
              href="/dashboard/complaints"
              variant="outline"
              size="sm"
              rightIcon={<ArrowRight className="size-3.5" aria-hidden="true" />}
            >
              View All Complaints
            </ButtonLink>
          </div>
        </div>

        <ul className="divide-y divide-line">
          {reports.map((complaint) => {
            const Icon = categoryIcons[complaint.category] ?? Construction;
            const isLocal = "demo" in complaint;
            return (
              <li
                key={complaint.id}
                className="p-4 transition-colors duration-200 hover:bg-ivory/50 sm:px-6 sm:py-5"
              >
                <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
                  <div className="flex min-w-0 items-start gap-3.5">
                    <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-brand-soft text-brand">
                      <Icon className="size-[18px]" aria-hidden="true" />
                    </span>
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1">
                        <h3 className="text-[15px] font-bold leading-snug text-ink">
                          {complaint.title}
                        </h3>
                        <span className="font-mono text-[11px] font-medium text-muted">
                          {complaint.id}
                        </span>
                      </div>
                      <div className="mt-1.5 flex flex-wrap items-center gap-x-3 gap-y-1.5 text-xs text-muted">
                        <span className="inline-flex items-center gap-1">
                          <MapPin className="size-3.5" aria-hidden="true" />
                          {complaint.location}
                        </span>
                        <Badge variant="neutral" className="px-2 py-0.5 text-[11px]">
                          {complaint.category}
                        </Badge>
                        {isLocal && (
                          <Badge variant="accent" className="px-2 py-0.5 text-[11px]">
                            Saved in this browser
                          </Badge>
                        )}
                        <span className="inline-flex items-center gap-1">
                          <CalendarDays className="size-3.5" aria-hidden="true" />
                          {complaint.date}
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="flex shrink-0 items-center gap-2.5 pl-[54px] lg:pl-0">
                    <StatusBadge status={complaint.status} />
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => setSelected(complaint)}
                      rightIcon={
                        <ChevronRight className="size-3.5" aria-hidden="true" />
                      }
                    >
                      View Details
                    </Button>
                  </div>
                </div>
              </li>
            );
          })}
        </ul>

        <p className="mt-auto border-t border-line px-5 py-3 text-[11px] leading-relaxed text-muted sm:px-6">
          These complaints are fictional demonstration records for the
          hackathon preview.
        </p>
      </Card>

      <Modal
        open={selected !== null}
        onClose={() => setSelected(null)}
        title={selected ? selected.title : "Complaint details"}
        description={
          selected
            ? `${selected.id} · Submitted ${selected.date}`
            : undefined
        }
        size="lg"
        footer={
          <>
            <Button variant="outline" onClick={() => setSelected(null)}>
              Close
            </Button>
            <ButtonLink
              href={
                selected
                  ? `/dashboard/complaints?complaint=${selected.id}`
                  : "/dashboard/complaints"
              }
              rightIcon={<ArrowRight className="size-4" aria-hidden="true" />}
            >
              View in My Complaints
            </ButtonLink>
          </>
        }
      >
        {selected && (
          <div className="flex flex-col gap-5">
            <div className="flex flex-wrap items-center gap-2">
              <StatusBadge status={selected.status} />
              <Badge variant="neutral">{selected.category}</Badge>
            </div>

            <dl className="grid gap-3 rounded-xl border border-line bg-ivory/60 p-4 text-sm sm:grid-cols-2">
              <div>
                <dt className="text-xs font-semibold text-muted">Location</dt>
                <dd className="mt-0.5 font-semibold text-ink">
                  {selected.location}
                </dd>
              </div>
              <div>
                <dt className="text-xs font-semibold text-muted">
                  Category
                </dt>
                <dd className="mt-0.5 font-semibold text-ink">
                  {selected.category}
                </dd>
              </div>
              <div className="sm:col-span-2">
                <dt className="text-xs font-semibold text-muted">
                  Latest update
                </dt>
                <dd className="mt-0.5 font-semibold text-ink">
                  {selected.lastUpdate}
                </dd>
              </div>
            </dl>

            <div>
              <h3 className="text-xs font-bold uppercase tracking-[0.14em] text-brand/70">
                Description
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">
                {selected.description}
              </p>
            </div>

            <div>
              <h3 className="text-xs font-bold uppercase tracking-[0.14em] text-brand/70">
                Progress
              </h3>
              <ol className="mt-3 flex flex-col">
                {selected.timeline.map((step, index) => (
                  <li key={step.label} className="relative flex gap-3 pb-4 last:pb-0">
                    {index < selected.timeline.length - 1 && (
                      <span
                        aria-hidden="true"
                        className={`absolute left-[11px] top-6 h-[calc(100%-12px)] w-px ${
                          step.done && selected.timeline[index + 1].done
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

            <p className="text-[11px] leading-relaxed text-muted">
              Sample complaint record shown for demonstration only.
            </p>
          </div>
        )}
      </Modal>
    </>
  );
}
