import {
  CircleCheck,
  ClipboardList,
  Clock,
  Users,
  type LucideIcon,
} from "lucide-react";
import { CountUp } from "@/components/motion/CountUp";
import { Reveal } from "@/components/motion/Reveal";
import { Badge } from "@/components/ui/Badge";

type Stat = {
  label: string;
  value: number;
  note: string;
  icon: LucideIcon;
  tone: string;
  padStart?: number;
};

const stats: Stat[] = [
  {
    label: "Issues Reported",
    value: 12,
    note: "Across Jaipur",
    icon: ClipboardList,
    tone: "bg-brand-soft text-brand",
  },
  {
    label: "Issues Resolved",
    value: 8,
    note: "Closed after verification",
    icon: CircleCheck,
    tone: "bg-success-soft text-success",
    padStart: 2,
  },
  {
    label: "In Progress",
    value: 3,
    note: "Being worked on now",
    icon: Clock,
    tone: "bg-warning-soft text-warning",
    padStart: 2,
  },
  {
    label: "Community Impact",
    value: 156,
    note: "Support actions this year",
    icon: Users,
    tone: "bg-accent-soft text-[#4c6b12]",
  },
];

export function CivicStats() {
  return (
    <section aria-labelledby="civic-stats-heading">
      <div className="flex items-center justify-between gap-3">
        <h2
          id="civic-stats-heading"
          className="text-sm font-bold uppercase tracking-[0.14em] text-brand/70"
        >
          Your civic snapshot
        </h2>
        <Badge variant="neutral">Demo values</Badge>
      </div>

      <dl className="mt-4 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <Reveal key={stat.label} delay={index * 0.06} className="h-full">
              <div className="group flex h-full flex-col rounded-2xl border border-line bg-surface p-5 shadow-card transition-all duration-300 hover:-translate-y-0.5 hover:border-line-strong hover:shadow-lift">
                <div className="order-1 flex items-center justify-between">
                  <span
                    className={`flex size-10 items-center justify-center rounded-xl ${stat.tone}`}
                  >
                    <Icon className="size-5" aria-hidden="true" />
                  </span>
                  <span
                    aria-hidden="true"
                    className="text-[11px] font-extrabold tracking-[0.14em] text-ink/20"
                  >
                    0{index + 1}
                  </span>
                </div>
                <dt className="order-3 mt-1 text-sm font-bold text-ink">
                  {stat.label}
                </dt>
                <dd className="order-2 mt-4 text-[34px] font-extrabold leading-none tracking-tight text-ink">
                  <CountUp value={stat.value} padStart={stat.padStart} />
                </dd>
                <p className="order-4 mt-1.5 text-xs text-muted">{stat.note}</p>
              </div>
            </Reveal>
          );
        })}
      </dl>
    </section>
  );
}
