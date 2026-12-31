import type { ButtonHTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/utils";

type FilterChipProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  active?: boolean;
  icon?: ReactNode;
  count?: number;
};

/** Pill-shaped toggle used by the complaint and community filter bars. */
export function FilterChip({
  active = false,
  icon,
  count,
  className,
  children,
  ...props
}: FilterChipProps) {
  return (
    <button
      type="button"
      aria-pressed={active}
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-semibold transition-colors duration-200",
        active
          ? "border-brand bg-brand text-white shadow-[0_6px_16px_-10px_rgba(18,60,50,0.7)]"
          : "border-line bg-surface text-ink/75 hover:border-brand/40 hover:text-brand",
        className
      )}
      {...props}
    >
      {icon}
      {children}
      {typeof count === "number" && (
        <span
          className={cn(
            "rounded-full px-1.5 py-0.5 text-[10px] font-bold leading-none",
            active ? "bg-white/15 text-white" : "bg-ivory text-muted"
          )}
        >
          {count}
        </span>
      )}
    </button>
  );
}
