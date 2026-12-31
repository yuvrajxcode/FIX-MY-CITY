"use client";

import { Pencil, TriangleAlert } from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import {
  ISSUE_CATEGORIES,
  ISSUE_SEVERITIES,
  type GeoCoordinates,
  type MediaItem,
  type ReportDraft,
  type ReportErrors,
} from "@/lib/report-issue";
import { cn } from "@/lib/utils";

type ReviewStepProps = {
  draft: ReportDraft;
  media: MediaItem[];
  consent: boolean;
  errors: ReportErrors;
  coordinates: GeoCoordinates | null;
  onEdit: (step: 0 | 1) => void;
  onConsentChange: (checked: boolean) => void;
};

function EditButton({
  step,
  onEdit,
  label,
}: {
  step: 0 | 1;
  onEdit: (step: 0 | 1) => void;
  label: string;
}) {
  return (
    <button
      type="button"
      onClick={() => onEdit(step)}
      aria-label={`Edit ${label}`}
      className="inline-flex items-center gap-1.5 rounded-lg px-2 py-1 text-xs font-bold text-brand transition-colors hover:bg-brand-soft"
    >
      <Pencil className="size-3.5" aria-hidden="true" />
      Edit
    </button>
  );
}

export function ReviewStep({
  draft,
  media,
  consent,
  errors,
  coordinates,
  onEdit,
  onConsentChange,
}: ReviewStepProps) {
  const category = ISSUE_CATEGORIES.find((item) => item.id === draft.category);
  const severity = ISSUE_SEVERITIES.find((item) => item.id === draft.severity);
  const CategoryIcon = category?.icon;

  return (
    <div className="flex flex-col gap-6">
      <div>
        <h2 className="text-lg font-extrabold tracking-tight text-ink sm:text-xl">
          Review and submit
        </h2>
        <p className="mt-1 text-sm leading-relaxed text-muted">
          Check your complaint before you submit it. You can edit any section.
        </p>
      </div>

      {/* Issue details */}
      <section
        aria-labelledby="review-details-heading"
        className="rounded-2xl border border-line bg-ivory/40"
      >
        <header className="flex items-center justify-between gap-3 border-b border-line px-4 py-3 sm:px-5">
          <h3
            id="review-details-heading"
            className="text-xs font-bold uppercase tracking-[0.14em] text-brand/70"
          >
            Issue details
          </h3>
          <EditButton step={0} onEdit={onEdit} label="issue details" />
        </header>
        <div className="flex flex-col gap-4 p-4 sm:p-5">
          <div>
            <p className="text-xs font-semibold text-muted">Category</p>
            <div className="mt-1.5">
              {category && CategoryIcon ? (
                <Badge variant="brand">
                  <CategoryIcon className="size-3.5" aria-hidden="true" />
                  {category.label}
                </Badge>
              ) : (
                <span className="text-sm text-muted">Not selected</span>
              )}
            </div>
          </div>
          <div>
            <p className="text-xs font-semibold text-muted">Issue title</p>
            <p className="mt-1 break-words text-[15px] font-bold leading-snug text-ink">
              {draft.title.trim()}
            </p>
          </div>
          <div>
            <p className="text-xs font-semibold text-muted">Description</p>
            <p className="mt-1 whitespace-pre-line break-words text-sm leading-relaxed text-ink/85">
              {draft.description.trim()}
            </p>
          </div>
          <div>
            <p className="text-xs font-semibold text-muted">
              Photos and video
            </p>
            {media.length > 0 ? (
              <ul className="mt-2 flex flex-wrap gap-2.5">
                {media.map((item) => (
                  <li
                    key={item.id}
                    className="w-24 overflow-hidden rounded-xl border border-line bg-surface"
                  >
                    <span className="block h-20 w-full overflow-hidden bg-ivory">
                      {item.kind === "image" ? (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img
                          src={item.url}
                          alt={`Preview of ${item.file.name}`}
                          className="size-full object-cover"
                        />
                      ) : (
                        <video
                          src={item.url}
                          className="size-full object-cover"
                          muted
                          playsInline
                          preload="metadata"
                          aria-label={`Preview of ${item.file.name}`}
                        />
                      )}
                    </span>
                    <span className="block truncate px-2 py-1.5 text-[10px] font-semibold text-muted">
                      {item.file.name}
                    </span>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="mt-1 text-sm text-muted">
                No photos or video added.
              </p>
            )}
          </div>
        </div>
      </section>

      {/* Location and severity */}
      <section
        aria-labelledby="review-location-heading"
        className="rounded-2xl border border-line bg-ivory/40"
      >
        <header className="flex items-center justify-between gap-3 border-b border-line px-4 py-3 sm:px-5">
          <h3
            id="review-location-heading"
            className="text-xs font-bold uppercase tracking-[0.14em] text-brand/70"
          >
            Location and severity
          </h3>
          <EditButton step={1} onEdit={onEdit} label="location and severity" />
        </header>
        <div className="flex flex-col gap-4 p-4 sm:p-5">
          <dl className="grid gap-x-6 gap-y-3 text-sm sm:grid-cols-2">
            <div className="sm:col-span-2">
              <dt className="text-xs font-semibold text-muted">
                Full address
              </dt>
              <dd className="mt-0.5 break-words font-semibold text-ink">
                {draft.address.trim()}
              </dd>
            </div>
            <div>
              <dt className="text-xs font-semibold text-muted">
                Area / locality
              </dt>
              <dd className="mt-0.5 break-words font-semibold text-ink">
                {draft.area.trim()}
              </dd>
            </div>
            <div>
              <dt className="text-xs font-semibold text-muted">City</dt>
              <dd className="mt-0.5 break-words font-semibold text-ink">
                {draft.city.trim()}
              </dd>
            </div>
            <div>
              <dt className="text-xs font-semibold text-muted">PIN code</dt>
              <dd className="mt-0.5 font-semibold text-ink">
                {draft.pinCode.trim()}
              </dd>
            </div>
            <div>
              <dt className="text-xs font-semibold text-muted">Landmark</dt>
              <dd className="mt-0.5 break-words font-semibold text-ink">
                {draft.landmark.trim() || "Not added"}
              </dd>
            </div>
          </dl>

          {coordinates && (
            <p className="rounded-xl border border-line bg-surface px-3.5 py-2.5 text-xs leading-relaxed text-muted">
              <span className="font-semibold text-ink">
                Browser location captured:
              </span>{" "}
              <span className="font-mono">
                Lat {coordinates.lat.toFixed(5)}, Lng{" "}
                {coordinates.lng.toFixed(5)}
              </span>
              . This coordinate is not a verified address.
            </p>
          )}

          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs font-semibold text-muted">Severity:</span>
            {severity ? (
              <Badge variant={severity.badge} dot>
                {severity.label}
              </Badge>
            ) : (
              <span className="text-sm text-muted">Not selected</span>
            )}
          </div>

          <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:gap-2">
            <span className="text-xs font-semibold text-muted">
              Public access impact:
            </span>
            <span className="text-sm font-semibold text-ink">
              {draft.publicAccessImpact
                ? "Yes, affects public access or pedestrian movement"
                : "Not reported"}
            </span>
          </div>
        </div>
      </section>

      {/* Consent */}
      <div className="flex flex-col gap-2">
        <label
          htmlFor="consent"
          className={cn(
            "flex cursor-pointer items-start gap-3 rounded-2xl border p-4 transition-colors duration-200",
            consent
              ? "border-brand bg-brand-soft/60"
              : errors.consent
                ? "border-danger/50 bg-danger-soft/40"
                : "border-line bg-surface hover:border-line-strong"
          )}
        >
          <input
            id="consent"
            type="checkbox"
            checked={consent}
            onChange={(event) => onConsentChange(event.target.checked)}
            aria-invalid={Boolean(errors.consent)}
            aria-describedby={errors.consent ? "consent-error" : undefined}
            className="mt-0.5 size-4 shrink-0 cursor-pointer accent-[#123c32]"
          />
          <span className="text-sm font-semibold leading-relaxed text-ink">
            I confirm that the information provided is accurate to the best of
            my knowledge.
            <span className="text-danger"> *</span>
          </span>
        </label>
        {errors.consent && (
          <p
            id="consent-error"
            role="alert"
            className="text-xs font-medium text-danger"
          >
            {errors.consent}
          </p>
        )}
      </div>

      <div className="flex items-start gap-2.5 rounded-2xl border border-warning/20 bg-warning-soft/60 p-4 text-xs leading-relaxed text-warning">
        <TriangleAlert
          className="mt-0.5 size-4 shrink-0"
          aria-hidden="true"
        />
        <p>
          <span className="font-bold">Demo submission.</span> This complaint is
          saved only in this browser. It is not sent to any municipal authority.
        </p>
      </div>
    </div>
  );
}
