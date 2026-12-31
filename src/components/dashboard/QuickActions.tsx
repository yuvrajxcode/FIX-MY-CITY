import {
  ArrowUpRight,
  ClipboardList,
  FilePlus2,
  Map as MapIcon,
  PhoneCall,
  type LucideIcon,
} from "lucide-react";
import Link from "next/link";

const actions: {
  title: string;
  description: string;
  href: string;
  icon: LucideIcon;
}[] = [
  {
    title: "Report an Issue",
    description: "Tell us what needs fixing in your area.",
    href: "/dashboard/report",
    icon: FilePlus2,
  },
  {
    title: "Explore City Map",
    description: "See reported issues across Jaipur.",
    href: "/dashboard/map",
    icon: MapIcon,
  },
  {
    title: "Track Complaints",
    description: "Follow the status of your reports.",
    href: "/dashboard/complaints",
    icon: ClipboardList,
  },
  {
    title: "Find Helplines",
    description: "Reach the right city department fast.",
    href: "/dashboard/cityconnect",
    icon: PhoneCall,
  },
];

export function QuickActions() {
  return (
    <section aria-labelledby="quick-actions-heading">
      <div className="flex items-center justify-between gap-3">
        <h2
          id="quick-actions-heading"
          className="text-sm font-bold uppercase tracking-[0.14em] text-brand/70"
        >
          Quick actions
        </h2>
      </div>

      <ul className="mt-4 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {actions.map((action) => {
          const Icon = action.icon;
          return (
            <li key={action.href} className="h-full">
              <Link
                href={action.href}
                className="group flex h-full items-start gap-4 rounded-2xl border border-line bg-surface p-5 shadow-card transition-all duration-300 hover:-translate-y-0.5 hover:border-line-strong hover:shadow-lift"
              >
                <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-brand-soft text-brand transition-colors duration-300 group-hover:bg-brand group-hover:text-accent">
                  <Icon className="size-5" aria-hidden="true" />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="flex items-center justify-between gap-2">
                    <span className="text-[15px] font-bold text-ink">
                      {action.title}
                    </span>
                    <ArrowUpRight
                      className="size-4 shrink-0 text-ink/25 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-brand"
                      aria-hidden="true"
                    />
                  </span>
                  <span className="mt-1 block text-[13px] leading-relaxed text-muted">
                    {action.description}
                  </span>
                </span>
              </Link>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
