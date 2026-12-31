import type { Metadata } from "next";
import { CalendarDays } from "lucide-react";
import { CivicContribution } from "@/components/dashboard/CivicContribution";
import { CivicStats } from "@/components/dashboard/CivicStats";
import { DashboardHero } from "@/components/dashboard/DashboardHero";
import { NeighbourhoodActivity } from "@/components/dashboard/NeighbourhoodActivity";
import { PriorityPoll } from "@/components/dashboard/PriorityPoll";
import { QuickActions } from "@/components/dashboard/QuickActions";
import { RecentActivity } from "@/components/dashboard/RecentActivity";
import { RecentReports } from "@/components/dashboard/RecentReports";
import { Reveal } from "@/components/motion/Reveal";

export const metadata: Metadata = {
  title: "Overview",
  description:
    "Your FIX MY CITY citizen dashboard: track complaints, vote on local priorities and see what is happening around you.",
};

export default function DashboardPage() {
  return (
    <div className="flex flex-col gap-6 lg:gap-8">
      {/* Welcome */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="text-2xl font-extrabold tracking-tight text-ink sm:text-[30px]">
            Good Morning, Citizen!
          </h1>
          <p className="mt-1.5 text-sm leading-relaxed text-muted sm:text-[15px]">
            Here&apos;s what&apos;s happening in your city today.
          </p>
        </div>
        <span className="hidden w-fit items-center gap-1.5 rounded-full border border-line bg-surface px-3.5 py-2 text-xs font-semibold text-ink/75 sm:inline-flex">
          <CalendarDays className="size-3.5 text-brand" aria-hidden="true" />
          Wednesday, 30 Dec 2026
        </span>
      </div>

      <DashboardHero />

      <CivicStats />

      {/* Recent reports + poll */}
      <div className="grid gap-6 lg:grid-cols-3">
        <Reveal className="lg:col-span-2">
          <RecentReports />
        </Reveal>
        <Reveal delay={0.08}>
          <PriorityPoll />
        </Reveal>
      </div>

      {/* Neighbourhood + contribution */}
      <div className="grid gap-6 lg:grid-cols-3">
        <Reveal className="lg:col-span-2">
          <NeighbourhoodActivity />
        </Reveal>
        <Reveal delay={0.08}>
          <CivicContribution />
        </Reveal>
      </div>

      <QuickActions />

      <Reveal>
        <RecentActivity />
      </Reveal>
    </div>
  );
}
