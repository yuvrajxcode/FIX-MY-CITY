import { ArrowRight, Trophy } from "lucide-react";
import { ButtonLink } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { civicContribution } from "@/lib/dashboard-data";

export function CivicContribution() {
  return (
    <Card className="relative flex h-full flex-col overflow-hidden border-brand bg-brand p-5 text-white sm:p-6">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-16 -top-16 size-48 rounded-full bg-accent/15 blur-3xl"
      />

      <div className="relative flex items-start justify-between gap-3">
        <div>
          <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-accent">
            Recognition
          </p>
          <h2 className="mt-1.5 text-lg font-extrabold tracking-tight text-white">
            Your Civic Contribution
          </h2>
        </div>
        <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-white/10 text-accent">
          <Trophy className="size-5" aria-hidden="true" />
        </span>
      </div>

      <div className="relative mt-5 flex items-end gap-3">
        <span className="text-[44px] font-extrabold leading-none tracking-tight text-white">
          {civicContribution.points}
        </span>
        <div className="pb-1">
          <p className="text-sm font-bold text-white">Civic Points</p>
          <p className="text-[11px] text-white/55">Earned this year</p>
        </div>
      </div>

      <dl className="relative mt-5 grid grid-cols-3 gap-2 rounded-xl border border-white/10 bg-white/[0.06] p-3">
        <div>
          <dt className="text-[10px] font-semibold uppercase tracking-[0.08em] text-white/50">
            Reported
          </dt>
          <dd className="mt-1 text-lg font-extrabold text-white">
            {civicContribution.reported}
          </dd>
        </div>
        <div>
          <dt className="text-[10px] font-semibold uppercase tracking-[0.08em] text-white/50">
            Votes
          </dt>
          <dd className="mt-1 text-lg font-extrabold text-white">
            {civicContribution.votes}
          </dd>
        </div>
        <div>
          <dt className="text-[10px] font-semibold uppercase tracking-[0.08em] text-white/50">
            Rank
          </dt>
          <dd className="mt-1 text-lg font-extrabold text-accent">
            {civicContribution.rank}
          </dd>
        </div>
      </dl>

      <div className="relative mt-auto pt-5">
        <ButtonLink
          href="/dashboard/leaderboard"
          variant="secondary"
          size="sm"
          className="w-full"
          rightIcon={<ArrowRight className="size-3.5" aria-hidden="true" />}
        >
          View Leaderboard
        </ButtonLink>
        <p className="mt-2.5 text-center text-[11px] text-white/50">
          Fictional demo values.
        </p>
      </div>
    </Card>
  );
}
