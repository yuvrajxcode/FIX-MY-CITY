import type { LucideIcon } from "lucide-react";

type StatCardProps = {
  label: string;
  value: number;
  note: string;
  icon: LucideIcon;
  /** Tailwind classes for the icon tile, e.g. "bg-brand-soft text-brand". */
  tone: string;
  /** 1-based position, shown as a small "01" marker. */
  index: number;
};

/** Summary number card shared by the complaint tracking and community overviews. */
export function StatCard({
  label,
  value,
  note,
  icon: Icon,
  tone,
  index,
}: StatCardProps) {
  return (
    <div className="flex h-full flex-col rounded-2xl border border-line bg-surface p-5 shadow-card transition-all duration-300 hover:-translate-y-0.5 hover:border-line-strong hover:shadow-lift">
      <div className="flex items-center justify-between">
        <span
          className={`flex size-10 items-center justify-center rounded-xl ${tone}`}
        >
          <Icon className="size-5" aria-hidden="true" />
        </span>
        <span
          aria-hidden="true"
          className="text-[11px] font-extrabold tracking-[0.14em] text-ink/20"
        >
          {String(index).padStart(2, "0")}
        </span>
      </div>
      <p className="mt-4 text-[32px] font-extrabold leading-none tracking-tight text-ink">
        {value}
      </p>
      <p className="mt-2 text-sm font-bold text-ink">{label}</p>
      <p className="mt-0.5 text-xs text-muted">{note}</p>
    </div>
  );
}
