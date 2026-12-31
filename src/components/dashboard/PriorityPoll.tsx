"use client";

import { motion } from "framer-motion";
import { Check, Vote } from "lucide-react";
import { useState, useSyncExternalStore } from "react";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import {
  pollOptions,
  pollQuestion,
} from "@/lib/dashboard-data";
import {
  getPollVote,
  getServerPollVote,
  setPollVote,
  subscribePollVote,
} from "@/lib/demo-poll";
import { cn } from "@/lib/utils";

export function PriorityPoll() {
  const vote = useSyncExternalStore(
    subscribePollVote,
    getPollVote,
    getServerPollVote
  );
  const [selected, setSelected] = useState<string | null>(null);
  const hasVoted = vote !== null;

  const results = pollOptions.map((option) => {
    const votes = option.baseVotes + (vote === option.id ? 1 : 0);
    return { ...option, votes };
  });
  const totalVotes = results.reduce((sum, option) => sum + option.votes, 0);
  const maxVotes = Math.max(...results.map((option) => option.votes));

  return (
    <Card id="poll" className="flex h-full scroll-mt-24 flex-col">
      <div className="flex items-start justify-between gap-3 p-5 pb-0 sm:p-6 sm:pb-0">
        <div>
          <p className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-brand/70">
            <Vote className="size-3.5" aria-hidden="true" />
            Community priority poll
          </p>
          <h2 className="mt-2 text-xl font-extrabold leading-snug tracking-tight text-ink">
            Your Community. Your Priority.
          </h2>
        </div>
        <Badge variant="accent" dot className="shrink-0">
          Demo poll
        </Badge>
      </div>

      <div className="flex flex-1 flex-col p-5 pt-4 sm:p-6 sm:pt-4">
        <fieldset>
          <legend className="text-sm font-semibold leading-relaxed text-ink/85">
            {pollQuestion}
          </legend>

          {!hasVoted ? (
            <div className="mt-4 flex flex-col gap-2.5">
              {pollOptions.map((option) => {
                const active = selected === option.id;
                return (
                  <button
                    key={option.id}
                    type="button"
                    role="radio"
                    aria-checked={active}
                    onClick={() => setSelected(option.id)}
                    className={cn(
                      "flex items-center gap-3 rounded-xl border px-4 py-3 text-left text-sm font-semibold transition-all duration-200",
                      active
                        ? "border-brand bg-brand-soft text-brand"
                        : "border-line bg-ivory/50 text-ink/80 hover:border-brand/30 hover:bg-ivory"
                    )}
                  >
                    <span
                      aria-hidden="true"
                      className={cn(
                        "flex size-4.5 shrink-0 items-center justify-center rounded-full border-2 transition-colors",
                        active
                          ? "border-brand bg-brand text-white"
                          : "border-line-strong bg-surface"
                      )}
                    >
                      {active && <Check className="size-3" />}
                    </span>
                    {option.label}
                  </button>
                );
              })}
            </div>
          ) : (
            <div className="mt-4">
              <ul className="flex flex-col gap-4">
                {results.map((option) => {
                  const percent = Math.round((option.votes / totalVotes) * 100);
                  const isYourVote = vote === option.id;
                  return (
                    <li key={option.id}>
                      <div className="flex items-center justify-between gap-3 text-sm">
                        <span
                          className={cn(
                            "flex items-center gap-1.5",
                            option.votes === maxVotes
                              ? "font-bold text-ink"
                              : "font-semibold text-ink/75"
                          )}
                        >
                          {option.label}
                          {isYourVote && (
                            <span className="rounded-full bg-accent-soft px-2 py-0.5 text-[10px] font-bold uppercase tracking-[0.08em] text-[#4c6b12]">
                              Your vote
                            </span>
                          )}
                        </span>
                        <span className="shrink-0 text-xs font-bold text-muted">
                          {option.votes} votes ·{" "}
                          <span className="text-ink">{percent}%</span>
                        </span>
                      </div>
                      <div
                        className="mt-2 h-2 overflow-hidden rounded-full bg-brand-soft"
                        role="progressbar"
                        aria-label={`${option.label}: ${percent}%`}
                        aria-valuemin={0}
                        aria-valuemax={100}
                        aria-valuenow={percent}
                      >
                        <motion.div
                          className={cn(
                            "h-full rounded-full",
                            option.votes === maxVotes ? "bg-brand" : "bg-brand/45"
                          )}
                          initial={{ width: 0 }}
                          animate={{ width: `${percent}%` }}
                          transition={{
                            duration: 0.7,
                            ease: [0.22, 1, 0.36, 1],
                          }}
                        />
                      </div>
                    </li>
                  );
                })}
              </ul>

              <motion.div
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: 0.2 }}
                className="mt-5 flex items-start gap-2.5 rounded-xl bg-success-soft px-3.5 py-3"
              >
                <span className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full bg-success text-white">
                  <Check className="size-3" aria-hidden="true" />
                </span>
                <p className="text-xs leading-relaxed text-success">
                  Thank you — your vote was counted. One vote is allowed per
                  session in this demo.
                </p>
              </motion.div>
            </div>
          )}
        </fieldset>

        <div className="mt-auto pt-5">
          {!hasVoted && (
            <Button
              className="w-full"
              disabled={!selected}
              onClick={() => {
                if (selected) setPollVote(selected);
              }}
            >
              Submit Vote
            </Button>
          )}

          <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-xs text-muted">
            <span>
              Total votes:{" "}
              <strong className="font-bold text-ink">
                {totalVotes.toLocaleString("en-IN")}
              </strong>
            </span>
            <span>Ward 12 · Jaipur</span>
          </div>
          <p className="mt-2 text-[11px] leading-relaxed text-muted/80">
            Demonstration poll with sample data. Votes are stored only in this
            browser session.
          </p>
        </div>
      </div>
    </Card>
  );
}
