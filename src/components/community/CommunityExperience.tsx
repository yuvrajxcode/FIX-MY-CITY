"use client";

import {
  CircleCheck,
  FilePlus2,
  Info,
  MessagesSquare,
  RotateCcw,
  Search,
  ThumbsUp,
  Users,
} from "lucide-react";
import { useMemo, useState, useSyncExternalStore } from "react";
import { CommunityDiscussion } from "@/components/community/CommunityDiscussion";
import { CommunityIssueCard } from "@/components/community/CommunityIssueCard";
import { Badge } from "@/components/ui/Badge";
import { Button, ButtonLink } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { FilterChip } from "@/components/ui/FilterChip";
import { Input, Select } from "@/components/ui/FormField";
import { Modal } from "@/components/ui/Modal";
import { StatCard } from "@/components/ui/StatCard";
import { MAP_STATUSES, type MapStatusId } from "@/lib/city-map-data";
import {
  COMMUNITY_CATEGORIES,
  COMMUNITY_ISSUES,
  getCommunityIssue,
} from "@/lib/community-data";
import {
  getLocalComments,
  getServerLocalComments,
  getServerSupportedIds,
  getSupportedIds,
  subscribeComments,
  subscribeSupport,
} from "@/lib/community-store";
import type { CategoryId } from "@/lib/report-issue";

type CategoryFilter = "all" | CategoryId;
type StatusFilter = "all" | MapStatusId;

const INTRO_STEPS = [
  {
    icon: ThumbsUp,
    title: "Support",
    text: "Add your voice to the issues that matter to you.",
  },
  {
    icon: MessagesSquare,
    title: "Discuss",
    text: "Share a local update or ask a question.",
  },
  {
    icon: FilePlus2,
    title: "Report",
    text: "Raise a similar issue in your own area.",
  },
];

export function CommunityExperience() {
  const [category, setCategory] = useState<CategoryFilter>("all");
  const [status, setStatus] = useState<StatusFilter>("all");
  const [query, setQuery] = useState("");
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [announcement, setAnnouncement] = useState("");

  // Support and comments saved in this browser.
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

  const supportedSet = useMemo(() => new Set(supportedIds), [supportedIds]);

  // All overview numbers come from the demo posts plus local support.
  const stats = useMemo(() => {
    const totalSupport = COMMUNITY_ISSUES.reduce(
      (sum, issue) =>
        sum + issue.baseSupport + (supportedSet.has(issue.id) ? 1 : 0),
      0
    );
    const resolved = COMMUNITY_ISSUES.filter(
      (issue) => issue.status === "resolved"
    ).length;
    return { total: COMMUNITY_ISSUES.length, totalSupport, resolved };
  }, [supportedSet]);

  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = { all: COMMUNITY_ISSUES.length };
    COMMUNITY_ISSUES.forEach((issue) => {
      counts[issue.category] = (counts[issue.category] ?? 0) + 1;
    });
    return counts;
  }, []);

  const filtered = useMemo(() => {
    const needle = query.trim().toLowerCase();
    return COMMUNITY_ISSUES.filter((issue) => {
      if (category !== "all" && issue.category !== category) return false;
      if (status !== "all" && issue.status !== status) return false;
      if (!needle) return true;
      return (
        issue.title.toLowerCase().includes(needle) ||
        issue.area.toLowerCase().includes(needle) ||
        issue.id.toLowerCase().includes(needle)
      );
    });
  }, [category, status, query]);

  const filtersActive =
    category !== "all" || status !== "all" || query.trim() !== "";
  const selected = getCommunityIssue(selectedId);
  const closeDiscussion = () => setSelectedId(null);

  const resetFilters = () => {
    setCategory("all");
    setStatus("all");
    setQuery("");
  };

  const statCards = [
    {
      label: "Total Community Issues",
      value: stats.total,
      note: "Fictional demo posts around Jaipur",
      icon: Users,
      tone: "bg-brand-soft text-brand",
    },
    {
      label: "Total Community Support",
      value: stats.totalSupport,
      note: "Demo counts plus your local support",
      icon: ThumbsUp,
      tone: "bg-accent-soft text-[#4c6b12]",
    },
    {
      label: "Issues Resolved",
      value: stats.resolved,
      note: "Marked resolved in demo data",
      icon: CircleCheck,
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
              Your neighbourhood, working together
            </h2>
            <p className="mt-1.5 text-sm leading-relaxed text-muted">
              Every post below is a fictional demo issue from around Jaipur.
              Support the issues you care about, join the discussion with a
              comment, or report a similar problem in your own area. Support and
              comments are saved in this browser and do not change any official
              priority.
            </p>
          </div>
          <ul className="grid shrink-0 gap-3 sm:grid-cols-3 xl:w-[440px]">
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
      <section aria-labelledby="community-overview-heading">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2
            id="community-overview-heading"
            className="text-sm font-bold uppercase tracking-[0.14em] text-brand/70"
          >
            Community overview
          </h2>
          <Badge variant="neutral">Fictional demo statistics</Badge>
        </div>
        <dl className="mt-4 grid gap-4 sm:grid-cols-3">
          {statCards.map((stat, index) => (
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

      {/* Search and filters */}
      <Card className="p-4 sm:p-5">
        <div className="flex flex-col gap-4">
          <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
            <div className="relative w-full lg:max-w-sm">
              <label htmlFor="community-search" className="sr-only">
                Search community issues by title, area or complaint ID
              </label>
              <Search
                className="pointer-events-none absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-muted"
                aria-hidden="true"
              />
              <Input
                id="community-search"
                type="search"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Search by title, area or complaint ID"
                className="pl-10"
                autoComplete="off"
              />
            </div>
            <div className="flex flex-wrap items-center gap-2.5">
              <label htmlFor="community-status" className="sr-only">
                Filter issues by status
              </label>
              <Select
                id="community-status"
                value={status}
                onChange={(event) =>
                  setStatus(event.target.value as StatusFilter)
                }
                className="w-full sm:w-44"
              >
                <option value="all">All Statuses</option>
                {MAP_STATUSES.map((item) => (
                  <option key={item.id} value={item.id}>
                    {item.label}
                  </option>
                ))}
              </Select>
              <Badge variant="neutral" className="w-fit shrink-0">
                {filtered.length} of {COMMUNITY_ISSUES.length} shown
              </Badge>
            </div>
          </div>

          <div
            role="group"
            aria-label="Filter issues by category"
            className="flex flex-wrap items-center gap-2"
          >
            <FilterChip
              active={category === "all"}
              onClick={() => setCategory("all")}
              count={categoryCounts.all}
            >
              All Issues
            </FilterChip>
            {COMMUNITY_CATEGORIES.map((item) => {
              const Icon = item.icon;
              return (
                <FilterChip
                  key={item.id}
                  active={category === item.id}
                  onClick={() => setCategory(item.id)}
                  count={categoryCounts[item.id] ?? 0}
                  icon={<Icon className="size-3.5" aria-hidden="true" />}
                >
                  {item.label}
                </FilterChip>
              );
            })}
          </div>
        </div>
      </Card>

      <div className="flex flex-wrap items-center justify-between gap-2">
        <h2 className="text-base font-extrabold tracking-tight text-ink">
          Community issue feed
        </h2>
        <Badge variant="neutral">Fictional demo issues</Badge>
      </div>

      {filtered.length === 0 ? (
        <Card className="flex flex-col items-center px-6 py-12 text-center">
          <span className="flex size-12 items-center justify-center rounded-2xl bg-ivory text-muted">
            <Search className="size-5" aria-hidden="true" />
          </span>
          <h3 className="mt-3 text-base font-extrabold tracking-tight text-ink">
            No community issues match your filters
          </h3>
          <p className="mt-1 max-w-sm text-sm leading-relaxed text-muted">
            Try a different category, status or search term to see the demo
            issues around Jaipur.
          </p>
          <div className="mt-4 flex flex-wrap items-center justify-center gap-2">
            {filtersActive && (
              <Button
                variant="outline"
                size="sm"
                onClick={resetFilters}
                leftIcon={<RotateCcw className="size-3.5" aria-hidden="true" />}
              >
                Reset Filters
              </Button>
            )}
            <ButtonLink
              href="/dashboard/report"
              variant="ghost"
              size="sm"
              leftIcon={<FilePlus2 className="size-3.5" aria-hidden="true" />}
            >
              Report Similar Issue
            </ButtonLink>
          </div>
        </Card>
      ) : (
        <ul className="grid gap-4 lg:grid-cols-2">
          {filtered.map((issue) => (
            <li key={issue.id} className="h-full">
              <CommunityIssueCard
                issue={issue}
                commentCount={
                  issue.comments.length + (commentsMap[issue.id]?.length ?? 0)
                }
                onOpen={() => setSelectedId(issue.id)}
                onAnnounce={setAnnouncement}
              />
            </li>
          ))}
        </ul>
      )}

      <p className="flex items-start gap-2.5 rounded-2xl border border-line bg-surface px-4 py-3 text-xs leading-relaxed text-muted">
        <Info className="mt-0.5 size-4 shrink-0 text-brand" aria-hidden="true" />
        <span>
          <span className="font-semibold text-ink/80">
            Fictional demo community.
          </span>{" "}
          Issue posts, support counts and demo comments are invented for this
          hackathon preview. Your support and comments are stored only in this
          browser and are never sent to a department, the council or any other
          user.
        </span>
      </p>

      <p role="status" aria-live="polite" className="sr-only">
        {announcement}
      </p>

      <Modal
        open={selected !== null}
        onClose={closeDiscussion}
        title={selected ? selected.title : "Community discussion"}
        description={
          selected
            ? `${selected.id} · ${selected.categoryLabel} · ${selected.area}, Jaipur`
            : undefined
        }
        size="lg"
        footer={
          selected ? (
            <>
              <Button variant="outline" onClick={closeDiscussion}>
                Close
              </Button>
              <ButtonLink
                href={`/dashboard/report?category=${selected.category}`}
                leftIcon={<FilePlus2 className="size-4" aria-hidden="true" />}
              >
                Report Similar Issue
              </ButtonLink>
            </>
          ) : undefined
        }
      >
        {selected && (
          <CommunityDiscussion
            key={selected.id}
            issue={selected}
            onAnnounce={setAnnouncement}
          />
        )}
      </Modal>
    </div>
  );
}
