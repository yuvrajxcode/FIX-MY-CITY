import {
  ArrowRight,
  ArrowUpRight,
  Droplets,
  Footprints,
  MapPin,
  ThumbsUp,
  Waves,
  type LucideIcon,
} from "lucide-react";
import Link from "next/link";
import { Badge } from "@/components/ui/Badge";
import { ButtonLink } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { neighbourhoodIssues } from "@/lib/dashboard-data";

const categoryIcons: Record<string, LucideIcon> = {
  Drainage: Waves,
  "Water Leakage": Droplets,
  "Public Infrastructure": Footprints,
};

export function NeighbourhoodActivity() {
  return (
    <Card className="flex h-full flex-col">
      <div className="flex flex-wrap items-start justify-between gap-3 border-b border-line p-5 sm:p-6">
        <div>
          <h2 className="text-lg font-extrabold tracking-tight text-ink">
            What&apos;s Happening Around You?
          </h2>
          <p className="mt-1 text-sm text-muted">
            Civic issues reported by neighbours near you.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <ButtonLink
            href="/dashboard/map"
            variant="outline"
            size="sm"
            rightIcon={<ArrowRight className="size-3.5" aria-hidden="true" />}
          >
            Explore Nearby Issues
          </ButtonLink>
          <ButtonLink
            href="/dashboard/community"
            variant="outline"
            size="sm"
            rightIcon={<ArrowRight className="size-3.5" aria-hidden="true" />}
          >
            Community Activity
          </ButtonLink>
        </div>
      </div>

      <ul className="flex flex-1 flex-col gap-3 p-4 sm:p-6">
        {neighbourhoodIssues.map((issue) => {
          const Icon = categoryIcons[issue.category] ?? Waves;
          return (
            <li key={issue.id}>
              <Link
                href="/dashboard/map"
                className="group flex flex-col gap-3 rounded-xl border border-line bg-ivory/50 p-4 transition-all duration-300 hover:-translate-y-0.5 hover:border-line-strong hover:bg-surface hover:shadow-card sm:flex-row sm:items-center sm:justify-between"
              >
                <div className="flex min-w-0 items-start gap-3.5">
                  <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-brand-soft text-brand transition-colors duration-300 group-hover:bg-brand group-hover:text-accent">
                    <Icon className="size-[18px]" aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-muted">
                      {issue.category}
                    </p>
                    <h3 className="mt-1 text-[15px] font-bold leading-snug text-ink">
                      {issue.title}
                    </h3>
                    <div className="mt-1.5 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-muted">
                      <span className="inline-flex items-center gap-1">
                        <MapPin className="size-3.5" aria-hidden="true" />
                        {issue.area}
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <ThumbsUp className="size-3.5" aria-hidden="true" />
                        {issue.supporters} supporters
                      </span>
                    </div>
                  </div>
                </div>

                <div className="flex shrink-0 items-center gap-2 pl-[54px] sm:pl-0">
                  <Badge variant={issue.status.variant} dot>
                    {issue.status.label}
                  </Badge>
                  <ArrowUpRight
                    className="size-4 text-ink/25 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-brand"
                    aria-hidden="true"
                  />
                </div>
              </Link>
            </li>
          );
        })}
      </ul>

      <p className="mt-auto border-t border-line px-5 py-3 text-[11px] leading-relaxed text-muted sm:px-6">
        Sample neighbourhood issues for demonstration. Not live municipal
        records.
      </p>
    </Card>
  );
}
