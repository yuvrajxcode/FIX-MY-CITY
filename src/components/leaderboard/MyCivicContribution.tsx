"use client";

import {
  ClipboardList,
  FilePlus2,
  Info,
  MessageSquareText,
  ThumbsUp,
  Trophy,
} from "lucide-react";
import { useMemo, useSyncExternalStore } from "react";
import { Badge } from "@/components/ui/Badge";
import { ButtonLink } from "@/components/ui/Button";
import { StatCard } from "@/components/ui/StatCard";
import {
  getLocalComments,
  getServerLocalComments,
  getServerSupportedIds,
  getSupportedIds,
  subscribeComments,
  subscribeSupport,
} from "@/lib/community-store";
import { getMyContribution } from "@/lib/leaderboard-data";
import {
  getComplaints,
  getServerComplaints,
  subscribeComplaints,
} from "@/lib/report-issue";

/**
 * The current browser's own demo contribution. It reads only local data:
 * complaints saved by the report form, community supports and local
 * comments. Nothing here is shared with other users or any authority.
 */
export function MyCivicContribution() {
  const localComplaints = useSyncExternalStore(
    subscribeComplaints,
    getComplaints,
    getServerComplaints
  );
  const supportedIds = useSyncExternalStore(
    subscribeSupport,
    getSupportedIds,
    getServerSupportedIds
  );
  const commentsMap = useSyncExternalStore(
    subscribeComments,
    getLocalComments,
    getServerLocalComments
  );

  const mine = useMemo(
    () => getMyContribution(localComplaints, supportedIds, commentsMap),
    [localComplaints, supportedIds, commentsMap]
  );
  const tiles = [
    {
      label: "My Reported Issues",
      value: mine.reports,
      note: "Unique complaints saved in this browser",
      icon: ClipboardList,
      tone: "bg-brand-soft text-brand",
    },
    {
      label: "My Community Supports",
      value: mine.supports,
      note: "Community issues you support right now",
      icon: ThumbsUp,
      tone: "bg-accent-soft text-[#4c6b12]",
    },
    {
      label: "My Comments",
      value: mine.comments,
      note: "Comments saved on community issues",
      icon: MessageSquareText,
      tone: "bg-info-soft text-info",
    },
    {
      label: "My Civic Points",
      value: mine.points,
      note: "Local demo points from the scoring rules",
      icon: Trophy,
      tone: "bg-success-soft text-success",
    },
  ];

  return (
    <section aria-labelledby="my-contribution-heading">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2
            id="my-contribution-heading"
            className="text-base font-extrabold tracking-tight text-ink sm:text-lg"
          >
            My civic contribution
          </h2>
          <p className="mt-1 text-sm text-muted">
            Built only from the complaints, supports and comments saved in this
            browser.
          </p>
        </div>
        <Badge variant="neutral">Local demo contributions</Badge>
      </div>

      <dl className="mt-4 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {tiles.map((tile, index) => (
          <div key={tile.label} className="h-full">
            <dt className="sr-only">{tile.label}</dt>
            <dd className="h-full">
              <StatCard
                label={tile.label}
                value={tile.value}
                note={tile.note}
                icon={tile.icon}
                tone={tile.tone}
                index={index + 1}
              />
            </dd>
          </div>
        ))}
      </dl>

      {mine.isEmpty ? (
        <div className="mt-4 flex flex-col items-center gap-3 rounded-2xl border border-dashed border-line-strong bg-surface px-6 py-8 text-center">
          <span className="flex size-11 items-center justify-center rounded-xl bg-brand-soft text-brand">
            <Trophy className="size-5" aria-hidden="true" />
          </span>
          <div>
            <p className="text-sm font-bold text-ink">
              No local contributions yet
            </p>
            <p className="mx-auto mt-1 max-w-md text-xs leading-relaxed text-muted">
              Report an issue, or support and comment on a community issue. Your
              own demo points will show up here straight away.
            </p>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-2">
            <ButtonLink
              href="/dashboard/report"
              size="sm"
              leftIcon={<FilePlus2 className="size-3.5" aria-hidden="true" />}
            >
              Report an Issue
            </ButtonLink>
            <ButtonLink href="/dashboard/community" variant="outline" size="sm">
              Explore Community
            </ButtonLink>
          </div>
        </div>
      ) : (
        <div className="mt-4 rounded-2xl border border-line bg-surface px-4 py-3.5 sm:px-5">
          <p className="text-xs font-bold uppercase tracking-[0.14em] text-brand/70">
            How your demo points add up
          </p>
          <p className="mt-2 flex flex-wrap items-center gap-x-2 gap-y-1 text-sm text-ink/80">
            <span>{mine.reports} reported × 10</span>
            <span aria-hidden="true" className="text-muted">
              +
            </span>
            <span>{mine.supports} supported × 2</span>
            <span aria-hidden="true" className="text-muted">
              +
            </span>
            <span>{mine.comments} comments × 1</span>
            <span aria-hidden="true" className="text-muted">
              +
            </span>
            <span>{mine.resolved} resolved × 15</span>
            <span aria-hidden="true" className="text-muted">
              =
            </span>
            <span className="font-extrabold text-ink">
              {mine.points} points
            </span>
          </p>
          <p className="mt-1.5 text-[11px] leading-relaxed text-muted">
            Resolution points are added only when a saved complaint shows a
            Resolved status. Complaints saved from the report form start as
            Reported, so they earn 10 points each.
          </p>
        </div>
      )}

      <p className="mt-4 flex items-start gap-2.5 rounded-2xl border border-line bg-surface px-4 py-3 text-xs leading-relaxed text-muted">
        <Info className="mt-0.5 size-4 shrink-0 text-brand" aria-hidden="true" />
        <span>
          <span className="font-semibold text-ink/80">
            Local demo contributions only.
          </span>{" "}
          These numbers come from actions stored in this browser. They are not
          connected to an official government identity, a ward record or any
          public ranking system, and no one else can see them.
        </span>
      </p>
    </section>
  );
}
