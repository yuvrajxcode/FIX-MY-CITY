"use client";

import { Check } from "lucide-react";
import { Field, Input, Label, Textarea } from "@/components/ui/FormField";
import { MediaUploader } from "@/components/report/MediaUploader";
import {
  DESCRIPTION_MAX,
  DESCRIPTION_MIN,
  ISSUE_CATEGORIES,
  TITLE_MAX,
  type MediaItem,
  type ReportDraft,
  type ReportErrors,
} from "@/lib/report-issue";
import { cn } from "@/lib/utils";

type IssueDetailsStepProps = {
  draft: ReportDraft;
  errors: ReportErrors;
  media: MediaItem[];
  mediaErrors: string[];
  onUpdate: (patch: Partial<ReportDraft>) => void;
  onAddFiles: (files: File[]) => void;
  onRemoveMedia: (id: string) => void;
};

export function IssueDetailsStep({
  draft,
  errors,
  media,
  mediaErrors,
  onUpdate,
  onAddFiles,
  onRemoveMedia,
}: IssueDetailsStepProps) {
  const descriptionLength = draft.description.trim().length;
  const remaining = Math.max(DESCRIPTION_MIN - descriptionLength, 0);

  return (
    <div className="flex flex-col gap-7">
      <div>
        <h2 className="text-lg font-extrabold tracking-tight text-ink sm:text-xl">
          Tell us about the issue
        </h2>
        <p className="mt-1 text-sm leading-relaxed text-muted">
          Pick a category, then add a short title and a clear description.
        </p>
      </div>

      {/* Category */}
      <fieldset>
        <legend className="text-sm font-semibold text-ink">
          Category <span aria-hidden="true" className="text-danger">*</span>
        </legend>
        <p id="category-hint" className="mt-1 text-xs text-muted">
          Choose the category that fits best. You can pick only one.
        </p>
        <div
          role="radiogroup"
          aria-label="Issue category"
          aria-describedby={
            errors.category ? "category-error" : "category-hint"
          }
          className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-3 xl:grid-cols-4"
        >
          {ISSUE_CATEGORIES.map((category) => {
            const Icon = category.icon;
            const selected = draft.category === category.id;
            return (
              <button
                key={category.id}
                type="button"
                role="radio"
                aria-checked={selected}
                onClick={() => onUpdate({ category: category.id })}
                className={cn(
                  "group relative flex flex-col items-start gap-2.5 rounded-2xl border p-3.5 text-left transition-all duration-200 sm:p-4",
                  selected
                    ? "border-brand bg-brand-soft/70 shadow-[0_12px_28px_-20px_rgba(18,60,50,0.7)] ring-1 ring-brand/25"
                    : "border-line bg-surface hover:-translate-y-0.5 hover:border-brand/35 hover:shadow-card"
                )}
              >
                <span
                  className={cn(
                    "flex size-10 items-center justify-center rounded-xl transition-colors duration-200",
                    selected
                      ? "bg-brand text-accent"
                      : "bg-ivory text-brand group-hover:bg-brand-soft"
                  )}
                >
                  <Icon className="size-5" aria-hidden="true" />
                </span>
                <span className="flex flex-col gap-0.5">
                  <span className="pr-5 text-[13px] font-bold leading-snug text-ink sm:text-sm">
                    {category.label}
                  </span>
                  <span className="text-[11px] leading-snug text-muted">
                    {category.hint}
                  </span>
                </span>
                {selected && (
                  <span
                    aria-hidden="true"
                    className="absolute right-3 top-3 flex size-5 items-center justify-center rounded-full bg-brand text-accent"
                  >
                    <Check className="size-3" strokeWidth={3} />
                  </span>
                )}
              </button>
            );
          })}
        </div>
        {errors.category && (
          <p
            id="category-error"
            role="alert"
            className="mt-2 text-xs font-medium text-danger"
          >
            {errors.category}
          </p>
        )}
      </fieldset>

      {/* Title and description */}
      <div className="flex flex-col gap-5">
        <Field
          label="Issue title"
          htmlFor="issue-title"
          required
          error={errors.title}
        >
          <Input
            id="issue-title"
            value={draft.title}
            onChange={(event) => onUpdate({ title: event.target.value })}
            placeholder="Briefly describe the problem."
            maxLength={TITLE_MAX}
            autoComplete="off"
            aria-invalid={Boolean(errors.title)}
            aria-describedby={errors.title ? "issue-title-error" : undefined}
          />
        </Field>

        <div className="flex flex-col gap-1.5">
          <div className="flex items-baseline justify-between gap-3">
            <Label htmlFor="issue-description" required>
              Description
            </Label>
            <span
              className={cn(
                "text-xs font-medium tabular-nums",
                descriptionLength >= DESCRIPTION_MIN
                  ? "text-success"
                  : "text-muted"
              )}
            >
              {draft.description.length}/{DESCRIPTION_MAX}
            </span>
          </div>
          <Textarea
            id="issue-description"
            rows={5}
            value={draft.description}
            onChange={(event) =>
              onUpdate({ description: event.target.value })
            }
            placeholder="Tell us what happened, how serious the issue is and any other useful details..."
            maxLength={DESCRIPTION_MAX}
            aria-invalid={Boolean(errors.description)}
            aria-describedby={
              errors.description
                ? "issue-description-error"
                : "issue-description-hint"
            }
          />
          {errors.description ? (
            <p
              id="issue-description-error"
              role="alert"
              className="text-xs font-medium text-danger"
            >
              {errors.description}
            </p>
          ) : (
            <p
              id="issue-description-hint"
              className="text-xs leading-relaxed text-muted"
            >
              At least {DESCRIPTION_MIN} characters.{" "}
              {remaining > 0
                ? `${remaining} more needed.`
                : "Mention the exact spot and how long it has been like this."}
            </p>
          )}
        </div>
      </div>

      {/* Media */}
      <MediaUploader
        media={media}
        errors={mediaErrors}
        onAddFiles={onAddFiles}
        onRemove={onRemoveMedia}
      />
    </div>
  );
}
