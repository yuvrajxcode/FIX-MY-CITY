import { CalendarDays, Check, Clock } from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import type { TrackingStep } from "@/lib/tracking-data";

/**
 * Vertical progress timeline for one complaint.
 * Completed stages show a check and a date when the record has one.
 * The first unfinished stage is highlighted as the current stage; later
 * stages stay muted and are never shown as complete.
 */
export function TrackingTimeline({ steps }: { steps: TrackingStep[] }) {
  return (
    <ol className="mt-4 flex flex-col">
      {steps.map((step, index) => {
        const isLast = index === steps.length - 1;
        const next = steps[index + 1];
        const lineDone = step.state === "done" && next?.state === "done";
        const done = step.state === "done";
        const current = step.state === "current";

        return (
          <li
            key={step.id}
            className="relative flex gap-3.5 pb-5 last:pb-0"
            aria-current={current ? "step" : undefined}
          >
            {!isLast && (
              <span
                aria-hidden="true"
                className={`absolute left-[13px] top-8 h-[calc(100%-24px)] w-0.5 rounded-full ${
                  lineDone ? "bg-brand/35" : "bg-line"
                }`}
              />
            )}
            <span
              className={`relative flex size-7 shrink-0 items-center justify-center rounded-full border ${
                done
                  ? "border-brand bg-brand text-accent"
                  : current
                    ? "border-brand bg-accent text-brand-deep ring-4 ring-accent/30"
                    : "border-line-strong bg-surface text-muted"
              }`}
            >
              {done ? (
                <Check className="size-3.5" strokeWidth={3} aria-hidden="true" />
              ) : current ? (
                <Clock className="size-3.5" aria-hidden="true" />
              ) : (
                <span
                  aria-hidden="true"
                  className="size-1.5 rounded-full bg-current"
                />
              )}
            </span>

            <div className="min-w-0 flex-1 pt-0.5">
              <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
                <p
                  className={`text-sm font-bold ${
                    step.state === "pending" ? "text-muted" : "text-ink"
                  }`}
                >
                  {step.label}
                </p>
                {current && (
                  <Badge variant="accent" className="px-2 py-0.5 text-[10px]">
                    Current stage
                  </Badge>
                )}
                <span className="sr-only">
                  {done
                    ? "Completed"
                    : current
                      ? "Current stage, not completed yet"
                      : "Pending"}
                </span>
              </div>
              <p
                className={`mt-0.5 text-[13px] leading-relaxed ${
                  step.state === "pending" ? "text-muted/80" : "text-muted"
                }`}
              >
                {step.description}
              </p>
              {done ? (
                step.date ? (
                  <p className="mt-1 inline-flex items-center gap-1 text-xs font-medium text-ink/70">
                    <CalendarDays
                      className="size-3.5 text-muted"
                      aria-hidden="true"
                    />
                    {step.date}
                  </p>
                ) : (
                  <p className="mt-1 text-xs text-muted">
                    Completed · no date recorded
                  </p>
                )
              ) : (
                <p className="mt-1 text-xs text-muted">
                  {current ? "Not completed yet" : "Pending"}
                </p>
              )}
            </div>
          </li>
        );
      })}
    </ol>
  );
}
