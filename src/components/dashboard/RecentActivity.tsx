import {
  CircleCheck,
  Clock,
  FilePlus2,
  UserCheck,
  Vote,
  type LucideIcon,
} from "lucide-react";
import { Card } from "@/components/ui/Card";
import { recentActivity, type ActivityItem } from "@/lib/dashboard-data";

const iconMap: Record<ActivityItem["icon"], LucideIcon> = {
  submitted: FilePlus2,
  assigned: UserCheck,
  resolved: CircleCheck,
  poll: Vote,
};

const toneMap: Record<ActivityItem["tone"], string> = {
  brand: "bg-brand-soft text-brand",
  info: "bg-info-soft text-info",
  success: "bg-success-soft text-success",
  accent: "bg-accent-soft text-[#4c6b12]",
};

export function RecentActivity() {
  return (
    <Card>
      <div className="flex flex-wrap items-start justify-between gap-3 border-b border-line p-5 sm:p-6">
        <div>
          <h2 className="text-lg font-extrabold tracking-tight text-ink">
            Recent Activity
          </h2>
          <p className="mt-1 text-sm text-muted">
            Your latest civic actions and updates.
          </p>
        </div>
        <span className="rounded-full border border-line bg-ivory px-2.5 py-1 text-[11px] font-semibold text-muted">
          Demo timeline
        </span>
      </div>

      <ol className="grid gap-0 p-5 sm:p-6 lg:grid-cols-4 lg:gap-6">
        {recentActivity.map((item, index) => {
          const Icon = iconMap[item.icon];
          return (
            <li
              key={item.id}
              className={`relative flex gap-4 pb-5 last:pb-0 lg:flex-col lg:gap-3 lg:pb-0 ${
                index > 0
                  ? "border-t border-line pt-5 lg:border-l lg:border-t-0 lg:pl-6 lg:pt-0"
                  : ""
              }`}
            >
              {index < recentActivity.length - 1 && (
                <span
                  aria-hidden="true"
                  className="absolute left-[19px] top-12 h-[calc(100%-3rem)] w-px bg-line lg:hidden"
                />
              )}
              <span
                className={`relative flex size-10 shrink-0 items-center justify-center rounded-xl ${toneMap[item.tone]}`}
              >
                <Icon className="size-[18px]" aria-hidden="true" />
              </span>
              <div className="min-w-0">
                <p className="flex items-center gap-1.5 text-[11px] font-semibold text-muted">
                  <Clock className="size-3" aria-hidden="true" />
                  {item.time}
                </p>
                <h3 className="mt-1 text-sm font-bold leading-snug text-ink">
                  {item.title}
                </h3>
                <p className="mt-1 text-[13px] leading-relaxed text-muted">
                  {item.detail}
                </p>
              </div>
            </li>
          );
        })}
      </ol>
    </Card>
  );
}
