"use client";

import {
  CalendarDays,
  Ellipsis,
  MapPin,
  MessagesSquare,
  ThumbsUp,
} from "lucide-react";
import { SupportButton, useSupport } from "@/components/community/SupportButton";
import { MapStatusBadge, SeverityBadge } from "@/components/map/CivicBadges";
import { Card } from "@/components/ui/Card";
import type { CommunityIssue } from "@/lib/community-data";
import { ISSUE_CATEGORIES } from "@/lib/report-issue";

type CommunityIssueCardProps = {
  issue: CommunityIssue;
  commentCount: number;
  onOpen: () => void;
  onAnnounce: (message: string) => void;
};

/** One post in the community feed. The body opens the discussion view. */
export function CommunityIssueCard({
  issue,
  commentCount,
  onOpen,
  onAnnounce,
}: CommunityIssueCardProps) {
  const Icon =
    ISSUE_CATEGORIES.find((item) => item.id === issue.category)?.icon ?? Ellipsis;
  const { count } = useSupport(issue.id, issue.baseSupport);

  return (
    <Card className="flex h-full flex-col overflow-hidden transition-all duration-300 hover:border-line-strong hover:shadow-lift">
      <button
        type="button"
        onClick={onOpen}
        aria-label={`Open discussion for ${issue.title}`}
        className="group flex flex-1 flex-col gap-2.5 p-5 text-left"
      >
        <span className="flex items-start justify-between gap-3">
          <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-brand-soft text-brand transition-colors duration-300 group-hover:bg-brand group-hover:text-accent">
            <Icon className="size-5" aria-hidden="true" />
          </span>
          <span className="flex flex-wrap items-center justify-end gap-1.5">
            <MapStatusBadge
              status={issue.status}
              className="px-2 py-0.5 text-[11px]"
            />
            <SeverityBadge
              severity={issue.severity}
              className="px-2 py-0.5 text-[11px]"
            />
          </span>
        </span>

        <span className="mt-1 flex flex-wrap items-center gap-x-2 gap-y-1">
          <span className="text-[11px] font-bold uppercase tracking-[0.12em] text-brand/70">
            {issue.categoryLabel}
          </span>
          <span className="font-mono text-[11px] font-semibold text-muted">
            {issue.id}
          </span>
        </span>

        <span className="block text-base font-bold leading-snug text-ink transition-colors duration-200 group-hover:text-brand">
          {issue.title}
        </span>
        <span className="line-clamp-3 block text-sm leading-relaxed text-muted">
          {issue.description}
        </span>

        <span className="mt-auto flex flex-wrap items-center gap-x-3 gap-y-1.5 pt-2 text-xs text-muted">
          <span className="inline-flex items-center gap-1">
            <MapPin className="size-3.5" aria-hidden="true" />
            {issue.area}, Jaipur
          </span>
          <span className="inline-flex items-center gap-1">
            <CalendarDays className="size-3.5" aria-hidden="true" />
            Reported {issue.reportedDate}
          </span>
        </span>
      </button>

      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-line bg-ivory/40 px-5 py-3.5">
        <div className="flex flex-wrap items-center gap-2.5">
          <span className="inline-flex items-center gap-1.5 text-xs font-bold text-ink/75">
            <ThumbsUp className="size-3.5 text-brand" aria-hidden="true" />
            {count} {count === 1 ? "supporter" : "supporters"}
          </span>
          <SupportButton
            issueId={issue.id}
            baseSupport={issue.baseSupport}
            onToggle={(supported) =>
              onAnnounce(
                supported
                  ? `You supported ${issue.id}. Support is saved in this browser.`
                  : `Support removed from ${issue.id}.`
              )
            }
          />
        </div>
        <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-muted">
          <MessagesSquare className="size-3.5" aria-hidden="true" />
          {commentCount} {commentCount === 1 ? "comment" : "comments"}
        </span>
      </div>
    </Card>
  );
}
