"use client";

import { Check } from "lucide-react";
import { cn } from "@/lib/utils";

type StepProgressProps = {
  steps: readonly string[];
  current: number;
  /** Jump back to an earlier (completed) step. */
  onStepClick: (index: number) => void;
};

export function StepProgress({
  steps,
  current,
  onStepClick,
}: StepProgressProps) {
  return (
    <nav
      aria-label="Complaint progress"
      className="rounded-2xl border border-line bg-surface p-4 shadow-card sm:px-5 sm:py-4"
    >
      <ol className="flex items-start sm:items-center">
        {steps.map((label, index) => {
          const done = index < current;
          const active = index === current;
          return (
            <li
              key={label}
              className={cn(
                "flex min-w-0 items-start sm:items-center",
                index < steps.length - 1 && "flex-1"
              )}
            >
              <button
                type="button"
                onClick={() => done && onStepClick(index)}
                disabled={!done}
                aria-current={active ? "step" : undefined}
                className={cn(
                  "flex shrink-0 flex-col items-center gap-1.5 rounded-xl text-center sm:flex-row sm:gap-3 sm:text-left",
                  done && "cursor-pointer"
                )}
              >
                <span
                  className={cn(
                    "flex size-9 shrink-0 items-center justify-center rounded-full border text-sm font-extrabold transition-colors duration-200",
                    done && "border-brand bg-brand text-accent",
                    active &&
                      "border-brand bg-accent text-brand-deep ring-4 ring-accent/35",
                    !done && !active && "border-line-strong bg-ivory text-muted"
                  )}
                >
                  {done ? (
                    <Check className="size-4" strokeWidth={3} aria-hidden="true" />
                  ) : (
                    <span aria-hidden="true">{index + 1}</span>
                  )}
                </span>
                <span className="flex flex-col">
                  <span className="hidden text-[11px] font-bold uppercase tracking-[0.12em] text-muted sm:block">
                    Step {index + 1}
                  </span>
                  <span
                    className={cn(
                      "whitespace-nowrap text-[11px] font-bold leading-tight sm:text-sm",
                      active
                        ? "text-ink"
                        : done
                          ? "text-ink/80"
                          : "text-muted"
                    )}
                  >
                    {label}
                  </span>
                </span>
              </button>
              {index < steps.length - 1 && (
                <span
                  aria-hidden="true"
                  className={cn(
                    "mx-1.5 mt-[17px] h-0.5 min-w-2 flex-1 rounded-full transition-colors duration-200 sm:mx-4 sm:mt-0",
                    done ? "bg-brand" : "bg-line"
                  )}
                />
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
