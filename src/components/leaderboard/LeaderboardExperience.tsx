"use client";

import {
  ClipboardList,
  Crown,
  FilePlus2,
  Info,
  Map as MapIcon,
  MapPin,
  MessageSquareText,
  ThumbsUp,
  Users,
} from "lucide-react";
import { useMemo, useState } from "react";
import { MyCivicContribution } from "@/components/leaderboard/MyCivicContribution";
import { Badge } from "@/components/ui/Badge";
import { ButtonLink } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { FilterChip } from "@/components/ui/FilterChip";
import { StatCard } from "@/components/ui/StatCard";
import {
  getLeaderboardStats,
  getRanking,
  LEADERBOARD_PERIODS,
  POINT_RULES,
  type LeaderboardPeriod,
} from "@/lib/leaderboard-data";
import { cn } from "@/lib/utils";

const INTRO_STEPS = [
  {
    icon: FilePlus2,
    title: "Report responsibly",
    text: "Share real issues clearly and do not post duplicates.",
  },
  {
    icon: ThumbsUp,
    title: "Support genuinely",
    text: "Back the issues that matter to your neighbourhood.",
  },
  {
    icon: MessageSquareText,
    title: "Discuss with respect",
    text: "Add helpful updates and keep comments civil.",
  },
];

const ROW_GRID =
  "md:grid md:grid-cols-[52px_minmax(0,1fr)_96px_112px_112px_minmax(0,140px)] md:items-center md:gap-3";

export function LeaderboardExperience() {
  const [period, setPeriod] = useState<LeaderboardPeriod>("overall");

  // Points and ranks are always calculated from the demo activity counts.
  const ranking = useMemo(() => getRanking(period), [period]);
  const stats = useMemo(() => getLeaderboardStats(), []);
  const periodLabel =
    LEADERBOARD_PERIODS.find((item) => item.id === period)?.label ?? "Overall";

  const overview = [
    {
      label: "Total Participants",
      value: stats.participants,
      note: "Fictional demo profiles",
      icon: Users,
      tone: "bg-brand-soft text-brand",
    },
    {
      label: "Community Contributions",
      value: stats.contributions,
      note: "Demo reports, supports and comments",
      icon: ClipboardList,
      tone: "bg-info-soft text-info",
    },
    {
      label: "Issues Supported",
      value: stats.supports,
      note: "Demo supports across all issues",
      icon: ThumbsUp,
      tone: "bg-accent-soft text-[#4c6b12]",
    },
    {
      label: "Neighbourhoods Represented",
      value: stats.neighbourhoods,
      note: "Across the Jaipur demo areas",
      icon: MapPin,
      tone: "bg-success-soft text-success",
    },
  ];

  return (
    <div className="flex flex-col gap-6 lg:gap-8">
      {/* Intro */}
      <Card className="overflow-hidden">
        <div className="flex flex-col gap-5 p-5 sm:p-6 xl:flex-row xl:items-center xl:justify-between xl:gap-8">
          <div className="max-w-2xl">
            <h2 className="text-base font-extrabold tracking-tight text-ink sm:text-lg">
              How citizens contribute
            </h2>
            <p className="mt-1.5 text-sm leading-relaxed text-muted">
              Civic points celebrate responsible participation: reporting real
              problems clearly, supporting issues that matter, adding helpful
              comments and confirming when a problem is fixed. Report honestly,
              avoid duplicate posts and keep every discussion respectful. The
              profiles below are fictional demo examples.
            </p>
          </div>
          <ul className="grid shrink-0 gap-3 sm:grid-cols-3 xl:w-[460px]">
            {INTRO_STEPS.map((step) => {
              const Icon = step.icon;
              return (
                <li
                  key={step.title}
                  className="rounded-xl border border-line bg-ivory/60 p-3.5"
                >
                  <span className="flex size-9 items-center justify-center rounded-lg bg-brand-soft text-brand">
                    <Icon className="size-4" aria-hidden="true" />
                  </span>
                  <p className="mt-2.5 text-[13px] font-bold text-ink">
                    {step.title}
                  </p>
                  <p className="mt-0.5 text-[11px] leading-relaxed text-muted">
                    {step.text}
                  </p>
                </li>
              );
            })}
          </ul>
        </div>
      </Card>

      {/* Overview */}
      <section aria-labelledby="leaderboard-overview-heading">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2
            id="leaderboard-overview-heading"
            className="text-sm font-bold uppercase tracking-[0.14em] text-brand/70"
          >
            Leaderboard overview
          </h2>
          <Badge variant="neutral">Fictional demo statistics</Badge>
        </div>
        <dl className="mt-4 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {overview.map((stat, index) => (
            <div key={stat.label} className="h-full">
              <dt className="sr-only">{stat.label}</dt>
              <dd className="h-full">
                <StatCard
                  label={stat.label}
                  value={stat.value}
                  note={stat.note}
                  icon={stat.icon}
                  tone={stat.tone}
                  index={index + 1}
                />
              </dd>
            </div>
          ))}
        </dl>
      </section>

      {/* Top contributors */}
      <section aria-labelledby="top-contributors-heading">
        <Card className="overflow-hidden">
          <div className="flex flex-col gap-4 border-b border-line p-5 sm:p-6 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <h2
                id="top-contributors-heading"
                className="text-lg font-extrabold tracking-tight text-ink"
              >
                Top contributors
              </h2>
              <p className="mt-1 text-sm text-muted">
                Ranked by civic points ·{" "}
                <span className="font-semibold text-ink/80">{periodLabel}</span>
              </p>
            </div>
            <div
              role="group"
              aria-label="Choose leaderboard period"
              className="flex flex-wrap gap-2"
            >
              {LEADERBOARD_PERIODS.map((item) => (
                <FilterChip
                  key={item.id}
                  active={period === item.id}
                  onClick={() => setPeriod(item.id)}
                >
                  {item.label}
                </FilterChip>
              ))}
            </div>
          </div>

          {period !== "overall" && (
            <p className="flex items-start gap-2.5 border-b border-line bg-warning-soft/50 px-5 py-3 text-xs leading-relaxed text-warning sm:px-6">
              <Info className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
              <span>
                <span className="font-bold">Illustrative demo ranking.</span> No
                historical activity is stored, so the {periodLabel} counts are
                invented demo numbers. Only the demo scoring rules are applied
                to them.
              </span>
            </p>
          )}

          <div className="p-4 sm:p-5">
            {/* Desktop column headings */}
            <div
              aria-hidden="true"
              className={cn(
                "hidden px-4 pb-2 text-[11px] font-bold uppercase tracking-[0.12em] text-muted",
                ROW_GRID
              )}
            >
              <span className="text-center">Rank</span>
              <span>Citizen</span>
              <span className="text-right">Civic points</span>
              <span className="text-right">Contributions</span>
              <span className="text-right">Issues supported</span>
              <span>Neighbourhood</span>
            </div>

            <ol className="flex flex-col gap-2.5" aria-label="Contributor ranking">
              {ranking.map((person) => {
                const isTop = person.rank <= 3;
                const initials = person.name
                  .split(" ")
                  .map((part) => part[0] ?? "")
                  .join("")
                  .slice(0, 2)
                  .toUpperCase();
                const rankTone =
                  person.rank === 1
                    ? "border-accent bg-brand text-accent"
                    : person.rank === 2
                      ? "border-brand/15 bg-brand-soft text-brand"
                      : person.rank === 3
                        ? "border-warning/20 bg-warning-soft text-warning"
                        : "border-line bg-ivory text-muted";

                return (
                  <li
                    key={person.id}
                    className={cn(
                      "flex flex-col gap-2.5 rounded-2xl border px-4 py-3.5 transition-colors duration-200",
                      ROW_GRID,
                      person.rank === 1
                        ? "border-[#c7f36b] bg-accent-soft/50"
                        : isTop
                          ? "border-line-strong bg-ivory/70"
                          : "border-line bg-surface hover:border-line-strong"
                    )}
                  >
                    <div className="flex items-center gap-3 md:contents">
                      <span className="flex shrink-0 justify-center">
                        <span
                          className={cn(
                            "flex size-9 items-center justify-center rounded-full border text-sm font-extrabold",
                            rankTone
                          )}
                        >
                          {person.rank === 1 ? (
                            <Crown className="size-4" aria-hidden="true" />
                          ) : (
                            person.rank
                          )}
                          <span className="sr-only">Rank {person.rank}</span>
                        </span>
                      </span>

                      <span className="flex min-w-0 flex-1 items-center gap-3 md:flex-none">
                        <span
                          aria-hidden="true"
                          className={cn(
                            "flex size-9 shrink-0 items-center justify-center rounded-full text-[11px] font-extrabold",
                            person.rank === 1
                              ? "bg-brand text-accent"
                              : "bg-brand-soft text-brand"
                          )}
                        >
                          {initials}
                        </span>
                        <span className="min-w-0">
                          <span className="flex items-center gap-2">
                            <span className="truncate text-sm font-bold text-ink">
                              {person.name}
                            </span>
                            {person.rank === 1 && (
                              <span className="hidden shrink-0 md:inline-flex">
                                <Badge
                                  variant="accent"
                                  className="px-2 py-0.5 text-[10px]"
                                >
                                  Top contributor
                                </Badge>
                              </span>
                            )}
                          </span>
                          <span className="mt-0.5 flex items-center gap-1 text-[11px] text-muted md:hidden">
                            <MapPin
                              className="size-3"
                              aria-hidden="true"
                            />
                            {person.neighbourhood}
                          </span>
                        </span>
                      </span>

                      <span className="ml-auto text-right md:hidden">
                        <span className="block text-base font-extrabold leading-none tracking-tight text-ink tabular-nums">
                          {person.points}
                        </span>
                        <span className="mt-1 block text-[10px] font-bold uppercase tracking-[0.1em] text-muted">
                          points
                        </span>
                      </span>
                    </div>

                    <span className="hidden text-right text-base font-extrabold tracking-tight text-ink tabular-nums md:block">
                      <span className="sr-only">Civic points: </span>
                      {person.points}
                    </span>
                    <span className="hidden text-right text-sm font-semibold text-ink/80 tabular-nums md:block">
                      <span className="sr-only">Contributions: </span>
                      {person.contributions}
                    </span>
                    <span className="hidden text-right text-sm font-semibold text-ink/80 tabular-nums md:block">
                      <span className="sr-only">Issues supported: </span>
                      {person.supports}
                    </span>
                    <span className="hidden min-w-0 md:block">
                      <span className="block truncate text-sm font-medium text-ink/75">
                        {person.neighbourhood}
                      </span>
                    </span>

                    <span className="flex flex-wrap items-center gap-x-4 gap-y-1 pl-[48px] text-[11px] font-medium text-muted md:hidden">
                      <span>{person.contributions} contributions</span>
                      <span>{person.supports} issues supported</span>
                    </span>
                  </li>
                );
              })}
            </ol>

            <p className="mt-4 border-t border-line pt-3.5 text-[11px] leading-relaxed text-muted">
              {period === "overall"
                ? "Fictional demo profiles ranked with the demo scoring rules below. No real people are shown and no photographs are used."
                : `${periodLabel} is an illustrative demo ranking with invented activity counts. It does not reflect real participation data.`}
            </p>
          </div>
        </Card>
      </section>

      {/* How civic points work */}
      <section aria-labelledby="points-heading">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2
              id="points-heading"
              className="text-base font-extrabold tracking-tight text-ink sm:text-lg"
            >
              How civic points work
            </h2>
            <p className="mt-1 text-sm text-muted">
              These scoring rules are examples for the demo. They are not an
              official reward scheme.
            </p>
          </div>
          <Badge variant="neutral">Illustrative demo scoring rules</Badge>
        </div>

        <ul className="mt-4 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {POINT_RULES.map((rule) => {
            const Icon = rule.icon;
            return (
              <li key={rule.id} className="h-full">
                <Card className="flex h-full flex-col p-5 transition-all duration-300 hover:-translate-y-0.5 hover:border-line-strong hover:shadow-lift">
                  <div className="flex items-center justify-between gap-3">
                    <span
                      className={`flex size-10 items-center justify-center rounded-xl ${rule.tone}`}
                    >
                      <Icon className="size-5" aria-hidden="true" />
                    </span>
                    <Badge variant="brand" className="font-mono">
                      +{rule.points} {rule.points === 1 ? "point" : "points"}
                    </Badge>
                  </div>
                  <h3 className="mt-3.5 text-sm font-bold leading-snug text-ink">
                    {rule.label}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-muted">
                    {rule.note}
                  </p>
                </Card>
              </li>
            );
          })}
        </ul>

        <p className="mt-4 flex items-start gap-2.5 rounded-2xl border border-line bg-surface px-4 py-3 text-xs leading-relaxed text-muted">
          <Info
            className="mt-0.5 size-4 shrink-0 text-brand"
            aria-hidden="true"
          />
          <span>
            <span className="font-semibold text-ink/80">
              Fair play matters.
            </span>{" "}
            Spam, repeated reports for the same complaint ID, duplicate support
            and empty comments do not earn points. Resolution points (+15) are
            added only when a record itself shows the issue as Resolved. Points
            are demo values and do not change any official priority or ranking.
          </span>
        </p>
      </section>

      {/* My contribution */}
      <MyCivicContribution />

      {/* CTA */}
      <Card className="overflow-hidden border-brand bg-brand p-5 text-white sm:p-8">
        <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-2xl">
            <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-accent">
              Join in
            </p>
            <h2 className="mt-1.5 text-xl font-extrabold tracking-tight text-white sm:text-2xl">
              Be a civic champion in your neighbourhood
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-white/70">
              Report issues you actually see, support the ones that matter and
              add useful comments. Responsible participation keeps this
              community helpful for everyone.
            </p>
          </div>
          <div className="flex flex-col gap-2.5 sm:flex-row sm:flex-wrap lg:shrink-0">
            <ButtonLink
              href="/dashboard/report"
              variant="secondary"
              leftIcon={<FilePlus2 className="size-4" aria-hidden="true" />}
            >
              Report an Issue
            </ButtonLink>
            <ButtonLink
              href="/dashboard/community"
              variant="outline"
              leftIcon={<ThumbsUp className="size-4" aria-hidden="true" />}
            >
              Explore Community
            </ButtonLink>
            <ButtonLink
              href="/dashboard/map"
              variant="outline"
              leftIcon={<MapIcon className="size-4" aria-hidden="true" />}
            >
              Explore City Map
            </ButtonLink>
          </div>
        </div>
      </Card>
    </div>
  );
}
