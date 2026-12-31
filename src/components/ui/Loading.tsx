import { LoaderCircle } from "lucide-react";
import type { HTMLAttributes } from "react";
import { cn } from "@/lib/utils";

/* ---------- Spinner ---------- */

type SpinnerProps = {
  className?: string;
  label?: string;
};

export function Spinner({ className, label = "Loading" }: SpinnerProps) {
  return (
    <span role="status" aria-live="polite" className="inline-flex items-center gap-2">
      <LoaderCircle
        className={cn("size-5 animate-spin text-brand", className)}
        aria-hidden="true"
      />
      <span className="sr-only">{label}</span>
    </span>
  );
}

/* ---------- Skeleton ---------- */

export function Skeleton({
  className,
  ...props
}: HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      aria-hidden="true"
      className={cn("animate-pulse rounded-lg bg-brand-soft/70", className)}
      {...props}
    />
  );
}

/* ---------- Full loading state ---------- */

type LoadingStateProps = {
  label?: string;
  description?: string;
  className?: string;
};

export function LoadingState({
  label = "Loading",
  description,
  className,
}: LoadingStateProps) {
  return (
    <div
      role="status"
      aria-live="polite"
      className={cn(
        "flex min-h-56 flex-col items-center justify-center gap-3 rounded-2xl border border-dashed border-line-strong bg-surface/60 p-8 text-center",
        className
      )}
    >
      <span className="flex size-11 items-center justify-center rounded-xl bg-brand-soft">
        <LoaderCircle className="size-5 animate-spin text-brand" aria-hidden="true" />
      </span>
      <div>
        <p className="text-sm font-semibold text-ink">{label}</p>
        {description && (
          <p className="mt-1 text-sm text-muted">{description}</p>
        )}
      </div>
    </div>
  );
}
