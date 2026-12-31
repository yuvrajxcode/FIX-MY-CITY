"use client";

import dynamic from "next/dynamic";
import {
  CircleAlert,
  CircleCheck,
  LoaderCircle,
  LocateFixed,
  MapPin,
  X,
} from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Field, Input } from "@/components/ui/FormField";
import {
  ISSUE_SEVERITIES,
  PIN_LENGTH,
  type GeoState,
  type ReportDraft,
  type ReportErrors,
} from "@/lib/report-issue";
import { cn } from "@/lib/utils";

const LocationPreviewMap = dynamic(
  () => import("@/components/report/LocationPreviewMap"),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-48 w-full items-center justify-center rounded-xl border border-line bg-ivory sm:h-56">
        <LoaderCircle
          className="size-5 animate-spin text-brand"
          aria-hidden="true"
        />
        <span className="sr-only">Loading map preview</span>
      </div>
    ),
  }
);

type LocationStepProps = {
  draft: ReportDraft;
  errors: ReportErrors;
  geo: GeoState;
  onUpdate: (patch: Partial<ReportDraft>) => void;
  onUseLocation: () => void;
  onClearLocation: () => void;
};

export function LocationStep({
  draft,
  errors,
  geo,
  onUpdate,
  onUseLocation,
  onClearLocation,
}: LocationStepProps) {
  return (
    <div className="flex flex-col gap-7">
      <div>
        <h2 className="text-lg font-extrabold tracking-tight text-ink sm:text-xl">
          Where is the issue located?
        </h2>
        <p className="mt-1 text-sm leading-relaxed text-muted">
          Add the address details below. You can also capture your current
          location with the button.
        </p>
      </div>

      {/* Current location */}
      <div className="flex flex-col gap-3">
        <div className="flex flex-col gap-3 rounded-2xl border border-line bg-ivory/50 p-4 sm:flex-row sm:items-center sm:justify-between sm:p-5">
          <div className="flex items-start gap-3">
            <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-brand-soft text-brand">
              <MapPin className="size-5" aria-hidden="true" />
            </span>
            <div>
              <p className="text-sm font-bold text-ink">
                Use your current location
              </p>
              <p className="mt-0.5 text-xs leading-relaxed text-muted">
                Your browser asks for permission only after you click the
                button.
              </p>
            </div>
          </div>
          <Button
            variant="secondary"
            size="sm"
            className="shrink-0"
            onClick={onUseLocation}
            disabled={geo.status === "loading"}
            leftIcon={
              geo.status === "loading" ? (
                <LoaderCircle
                  className="size-4 animate-spin"
                  aria-hidden="true"
                />
              ) : (
                <LocateFixed className="size-4" aria-hidden="true" />
              )
            }
          >
            {geo.status === "loading"
              ? "Finding location…"
              : "Use My Current Location"}
          </Button>
        </div>

        {geo.status === "loading" && (
          <div
            role="status"
            aria-live="polite"
            className="flex items-start gap-3 rounded-2xl border border-line bg-surface p-4"
          >
            <LoaderCircle
              className="mt-0.5 size-4.5 shrink-0 animate-spin text-brand"
              aria-hidden="true"
            />
            <div>
              <p className="text-sm font-semibold text-ink">
                Getting your current location…
              </p>
              <p className="mt-0.5 text-xs leading-relaxed text-muted">
                Allow location access in your browser when it asks. You can
                keep filling the address in the meantime.
              </p>
            </div>
          </div>
        )}

        {geo.status === "error" && (
          <div
            role="alert"
            className="flex items-start gap-3 rounded-2xl border border-danger/20 bg-danger-soft p-4"
          >
            <CircleAlert
              className="mt-0.5 size-4.5 shrink-0 text-danger"
              aria-hidden="true"
            />
            <div>
              <p className="text-sm font-semibold text-danger">
                Location not available
              </p>
              <p className="mt-0.5 text-xs leading-relaxed text-danger/90">
                {geo.message}
              </p>
            </div>
          </div>
        )}

        {geo.status === "success" && (
          <div className="flex flex-col gap-3 rounded-2xl border border-success/20 bg-success-soft/50 p-4">
            <div className="flex flex-wrap items-start justify-between gap-2">
              <div className="flex items-start gap-2.5">
                <CircleCheck
                  className="mt-0.5 size-4.5 shrink-0 text-success"
                  aria-hidden="true"
                />
                <div>
                  <p className="text-sm font-semibold text-ink">
                    Current location captured
                  </p>
                  <p className="mt-0.5 font-mono text-xs text-muted">
                    Lat {geo.coords.lat.toFixed(5)}, Lng{" "}
                    {geo.coords.lng.toFixed(5)}
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={onClearLocation}
                className="inline-flex items-center gap-1 rounded-lg px-2 py-1 text-xs font-semibold text-muted transition-colors hover:bg-surface hover:text-ink"
              >
                <X className="size-3.5" aria-hidden="true" />
                Clear
              </button>
            </div>
            <LocationPreviewMap
              key={`${geo.coords.lat}-${geo.coords.lng}`}
              lat={geo.coords.lat}
              lng={geo.coords.lng}
            />
            <p className="text-[11px] leading-relaxed text-muted">
              The pin shows the coordinates shared by your browser. This is a
              map preview, not a verified address. Add the address details
              below.
            </p>
          </div>
        )}
      </div>

      {/* Address fields */}
      <div className="grid gap-5 sm:grid-cols-2">
        <Field
          label="Full address"
          htmlFor="issue-address"
          required
          error={errors.address}
          className="sm:col-span-2"
        >
          <Input
            id="issue-address"
            value={draft.address}
            onChange={(event) => onUpdate({ address: event.target.value })}
            placeholder="House or building, street name"
            autoComplete="street-address"
            aria-invalid={Boolean(errors.address)}
            aria-describedby={
              errors.address ? "issue-address-error" : undefined
            }
          />
        </Field>
        <Field
          label="Area / locality"
          htmlFor="issue-area"
          required
          error={errors.area}
        >
          <Input
            id="issue-area"
            value={draft.area}
            onChange={(event) => onUpdate({ area: event.target.value })}
            placeholder="e.g. Vaishali Nagar"
            autoComplete="address-level2"
            aria-invalid={Boolean(errors.area)}
            aria-describedby={errors.area ? "issue-area-error" : undefined}
          />
        </Field>
        <Field
          label="City"
          htmlFor="issue-city"
          required
          error={errors.city}
        >
          <Input
            id="issue-city"
            value={draft.city}
            onChange={(event) => onUpdate({ city: event.target.value })}
            placeholder="e.g. Jaipur"
            autoComplete="address-level1"
            aria-invalid={Boolean(errors.city)}
            aria-describedby={errors.city ? "issue-city-error" : undefined}
          />
        </Field>
        <Field
          label="PIN code"
          htmlFor="issue-pin"
          required
          error={errors.pinCode}
        >
          <Input
            id="issue-pin"
            value={draft.pinCode}
            onChange={(event) =>
              onUpdate({
                pinCode: event.target.value
                  .replace(/\D/g, "")
                  .slice(0, PIN_LENGTH),
              })
            }
            placeholder="6-digit PIN code"
            inputMode="numeric"
            maxLength={PIN_LENGTH}
            autoComplete="postal-code"
            aria-invalid={Boolean(errors.pinCode)}
            aria-describedby={errors.pinCode ? "issue-pin-error" : undefined}
          />
        </Field>
        <Field
          label="Landmark"
          htmlFor="issue-landmark"
          hint="Optional. A nearby place that helps find the spot."
        >
          <Input
            id="issue-landmark"
            value={draft.landmark}
            onChange={(event) => onUpdate({ landmark: event.target.value })}
            placeholder="e.g. Near Vaishali Circle"
            aria-describedby="issue-landmark-hint"
          />
        </Field>
      </div>

      {/* Severity */}
      <fieldset>
        <legend className="text-sm font-semibold text-ink">
          Issue severity{" "}
          <span aria-hidden="true" className="text-danger">
            *
          </span>
        </legend>
        <p id="severity-hint" className="mt-1 text-xs text-muted">
          How serious is the problem right now?
        </p>
        <div
          role="radiogroup"
          aria-label="Issue severity"
          aria-describedby={errors.severity ? "severity-error" : "severity-hint"}
          className="mt-3 grid gap-3 sm:grid-cols-2 xl:grid-cols-4"
        >
          {ISSUE_SEVERITIES.map((severity) => {
            const selected = draft.severity === severity.id;
            return (
              <button
                key={severity.id}
                type="button"
                role="radio"
                aria-checked={selected}
                onClick={() => onUpdate({ severity: severity.id })}
                className={cn(
                  "flex flex-col gap-2.5 rounded-2xl border p-4 text-left transition-all duration-200",
                  selected
                    ? severity.selected
                    : "border-line bg-surface hover:-translate-y-0.5 hover:border-line-strong hover:shadow-card"
                )}
              >
                <span className="flex items-center justify-between gap-2">
                  <span className="flex items-center gap-2">
                    <span
                      aria-hidden="true"
                      className={cn(
                        "size-2.5 shrink-0 rounded-full",
                        severity.dot
                      )}
                    />
                    <span className="text-sm font-bold text-ink">
                      {severity.label}
                    </span>
                  </span>
                  <span
                    aria-hidden="true"
                    className="flex items-end gap-0.5"
                  >
                    {[1, 2, 3, 4].map((bar) => (
                      <span
                        key={bar}
                        className={cn(
                          "w-1 rounded-full",
                          bar === 1 && "h-1.5",
                          bar === 2 && "h-2.5",
                          bar === 3 && "h-3.5",
                          bar === 4 && "h-4.5",
                          bar <= severity.level
                            ? severity.activeBar
                            : "bg-line-strong"
                        )}
                      />
                    ))}
                  </span>
                </span>
                <span className="text-xs leading-relaxed text-muted">
                  {severity.description}
                </span>
              </button>
            );
          })}
        </div>
        {errors.severity && (
          <p
            id="severity-error"
            role="alert"
            className="mt-2 text-xs font-medium text-danger"
          >
            {errors.severity}
          </p>
        )}
      </fieldset>

      {/* Public access impact */}
      <label
        htmlFor="public-access-impact"
        className={cn(
          "flex cursor-pointer items-start gap-3 rounded-2xl border p-4 transition-colors duration-200",
          draft.publicAccessImpact
            ? "border-brand bg-brand-soft/60"
            : "border-line bg-surface hover:border-line-strong"
        )}
      >
        <input
          id="public-access-impact"
          type="checkbox"
          checked={draft.publicAccessImpact}
          onChange={(event) =>
            onUpdate({ publicAccessImpact: event.target.checked })
          }
          className="mt-0.5 size-4 shrink-0 cursor-pointer accent-[#123c32]"
        />
        <span>
          <span className="block text-sm font-semibold text-ink">
            This issue is affecting public access or pedestrian movement.
          </span>
          <span className="mt-0.5 block text-xs leading-relaxed text-muted">
            Optional. Tick this if the issue blocks a road, footpath, crossing
            or public entry.
          </span>
        </span>
      </label>
    </div>
  );
}
