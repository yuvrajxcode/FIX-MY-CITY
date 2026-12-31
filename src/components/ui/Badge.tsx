import type { HTMLAttributes } from "react";
import { cn } from "@/lib/utils";

export type BadgeVariant =
  | "neutral"
  | "brand"
  | "accent"
  | "success"
  | "warning"
  | "danger"
  | "info";

const variants: Record<BadgeVariant, string> = {
  neutral: "bg-ivory text-muted border-line",
  brand: "bg-brand-soft text-brand border-brand/10",
  accent: "bg-accent-soft text-[#4c6b12] border-[#c7f36b]/60",
  success: "bg-success-soft text-success border-success/10",
  warning: "bg-warning-soft text-warning border-warning/10",
  danger: "bg-danger-soft text-danger border-danger/10",
  info: "bg-info-soft text-info border-info/10",
};

const dots: Record<BadgeVariant, string> = {
  neutral: "bg-muted",
  brand: "bg-brand",
  accent: "bg-[#7fb01f]",
  success: "bg-success",
  warning: "bg-warning",
  danger: "bg-danger",
  info: "bg-info",
};

type BadgeProps = HTMLAttributes<HTMLSpanElement> & {
  variant?: BadgeVariant;
  dot?: boolean;
};

export function Badge({
  variant = "neutral",
  dot = false,
  className,
  children,
  ...props
}: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-xs font-semibold leading-none",
        variants[variant],
        className
      )}
      {...props}
    >
      {dot && (
        <span
          aria-hidden="true"
          className={cn("size-1.5 rounded-full", dots[variant])}
        />
      )}
      {children}
    </span>
  );
}

/* ---------- Complaint status ---------- */

export type ComplaintStatus =
  | "submitted"
  | "assigned"
  | "under_review"
  | "in_progress"
  | "resolved"
  | "rejected";

const statusConfig: Record<
  ComplaintStatus,
  { label: string; variant: BadgeVariant }
> = {
  submitted: { label: "Submitted", variant: "info" },
  assigned: { label: "Assigned", variant: "info" },
  under_review: { label: "Under Review", variant: "warning" },
  in_progress: { label: "In Progress", variant: "brand" },
  resolved: { label: "Resolved", variant: "success" },
  rejected: { label: "Rejected", variant: "danger" },
};

export function StatusBadge({ status }: { status: ComplaintStatus }) {
  const config = statusConfig[status];
  return (
    <Badge variant={config.variant} dot>
      {config.label}
    </Badge>
  );
}
