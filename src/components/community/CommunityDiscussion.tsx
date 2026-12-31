"use client";

import { ClipboardList, MapPin, Send } from "lucide-react";
import { useState, useSyncExternalStore } from "react";
import { SupportButton, useSupport } from "@/components/community/SupportButton";
import { MapStatusBadge, SeverityBadge } from "@/components/map/CivicBadges";
import { Badge } from "@/components/ui/Badge";
import { Button, ButtonLink } from "@/components/ui/Button";
import { Textarea } from "@/components/ui/FormField";
import type { CommunityIssue } from "@/lib/community-data";
import {
  addLocalComment,
  formatCommentTime,
  getLocalComments,
  getServerLocalComments,
  MAX_COMMENT_LENGTH,
  subscribeComments,
} from "@/lib/community-store";

function initialsFor(name: string): string {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return "?";
  return parts
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? "")
    .join("");
}

function CommentItem({
  author,
  time,
  text,
  badge,
  local = false,
}: {
  author: string;
  time: string;
  text: string;
  badge: string;
  local?: boolean;
}) {
  return (
    <li className="flex gap-3 rounded-2xl border border-line bg-surface p-3.5">
      <span
        aria-hidden="true"
        className={`flex size-9 shrink-0 items-center justify-center rounded-full text-[11px] font-extrabold ${
          local ? "bg-accent text-brand-deep" : "bg-brand-soft text-brand"
        }`}
      >
        {initialsFor(author)}
      </span>
      <div className="min-w-0 flex-1">
        <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
          <p className="text-[13px] font-bold text-ink">{author}</p>
          <span className="text-[11px] text-muted">{time}</span>
          <Badge
            variant={local ? "accent" : "neutral"}
            className="px-2 py-0.5 text-[10px]"
          >
            {badge}
          </Badge>
        </div>
        <p className="mt-1 whitespace-pre-line break-words text-[13px] leading-relaxed text-ink/80">
          {text}
        </p>
      </div>
    </li>
  );
}

/**
 * Discussion body shown in the community modal: full issue info, demo
 * comments, locally saved comments and the comment form.
 */
export function CommunityDiscussion({
  issue,
  onAnnounce,
}: {
  issue: CommunityIssue;
  onAnnounce: (message: string) => void;
}) {
  const commentsMap = useSyncExternalStore(
    subscribeComments,
    getLocalComments,
    getServerLocalComments
  );
  const { count } = useSupport(issue.id, issue.baseSupport);

  const [text, setText] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [posted, setPosted] = useState(false);

  const localComments = commentsMap[issue.id] ?? [];
  const totalComments = issue.comments.length + localComments.length;

  const handlePost = () => {
    const trimmed = text.trim();
    if (!trimmed) {
      setError("Write a comment before posting.");
      setPosted(false);
      return;
    }
    const saved = addLocalComment(issue.id, trimmed);
    if (!saved) {
      setError("We could not save this comment. Check your browser storage.");
      setPosted(false);
      return;
    }
    setText("");
    setError(null);
    setPosted(true);
    onAnnounce("Comment added. It is saved in this browser.");
  };

  return (
    <div className="flex flex-col gap-5">
      <div className="flex flex-wrap items-center gap-2">
        <MapStatusBadge status={issue.status} />
        <SeverityBadge severity={issue.severity} />
        <Badge variant="neutral">Fictional demo issue</Badge>
      </div>

      <p className="whitespace-pre-line break-words text-sm leading-relaxed text-ink/80">
        {issue.description}
      </p>

      <dl className="grid gap-x-5 gap-y-3.5 rounded-2xl border border-line bg-ivory/60 p-4 text-sm sm:grid-cols-2">
        <div>
          <dt className="text-xs font-semibold text-muted">Complaint ID</dt>
          <dd className="mt-0.5 break-all font-mono text-xs font-semibold text-ink">
            {issue.id}
          </dd>
        </div>
        <div>
          <dt className="text-xs font-semibold text-muted">Reported on</dt>
          <dd className="mt-0.5 font-semibold text-ink">{issue.reportedDate}</dd>
        </div>
        <div>
          <dt className="text-xs font-semibold text-muted">Area</dt>
          <dd className="mt-0.5 font-semibold text-ink">{issue.area}, Jaipur</dd>
        </div>
        <div>
          <dt className="text-xs font-semibold text-muted">Category</dt>
          <dd className="mt-0.5 font-semibold text-ink">
            {issue.categoryLabel}
          </dd>
        </div>
      </dl>

      {/* Support */}
      <div className="flex flex-col gap-3 rounded-2xl border border-line bg-ivory/60 p-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-xs font-semibold text-muted">Community support</p>
          <p className="mt-0.5 flex items-baseline gap-1.5">
            <span className="text-2xl font-extrabold tracking-tight text-ink">
              {count}
            </span>
            <span className="text-xs font-semibold text-muted">
              {count === 1 ? "supporter" : "supporters"}
            </span>
          </p>
          <p className="mt-1 max-w-sm text-[11px] leading-relaxed text-muted">
            Support is saved in this browser and adds one to the fictional demo
            count. It does not change any official priority.
          </p>
        </div>
        <SupportButton
          issueId={issue.id}
          baseSupport={issue.baseSupport}
          size="md"
          onToggle={(supported) =>
            onAnnounce(
              supported
                ? `You supported ${issue.id}. Support is saved in this browser.`
                : `Support removed from ${issue.id}.`
            )
          }
        />
      </div>

      {/* Connections */}
      {(issue.mapIssueId || issue.complaintId) && (
        <div className="flex flex-wrap gap-2">
          {issue.mapIssueId && (
            <ButtonLink
              href={`/dashboard/map?issue=${issue.mapIssueId}`}
              variant="outline"
              size="sm"
              leftIcon={<MapPin className="size-3.5" aria-hidden="true" />}
            >
              View on City Map
            </ButtonLink>
          )}
          {issue.complaintId && (
            <ButtonLink
              href={`/dashboard/complaints?complaint=${issue.complaintId}`}
              variant="outline"
              size="sm"
              leftIcon={
                <ClipboardList className="size-3.5" aria-hidden="true" />
              }
            >
              View Complaint Record
            </ButtonLink>
          )}
        </div>
      )}

      {/* Discussion */}
      <div>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h3 className="text-xs font-bold uppercase tracking-[0.14em] text-brand/70">
            Discussion ({totalComments})
          </h3>
          <Badge variant="neutral">Fictional demo comments</Badge>
        </div>

        <ul className="mt-3 flex flex-col gap-2.5">
          {issue.comments.map((comment) => (
            <CommentItem
              key={comment.id}
              author={comment.author}
              time={comment.time}
              text={comment.text}
              badge="Demo comment"
            />
          ))}
          {localComments.map((comment) => (
            <CommentItem
              key={comment.id}
              author="You"
              time={formatCommentTime(comment.createdAt)}
              text={comment.text}
              badge="Saved locally"
              local
            />
          ))}
        </ul>

        <div className="mt-5 rounded-2xl border border-line bg-ivory/40 p-4">
          <label
            htmlFor="community-comment"
            className="text-sm font-semibold text-ink"
          >
            Add a comment
          </label>
          <Textarea
            id="community-comment"
            rows={3}
            value={text}
            onChange={(event) => {
              setText(event.target.value);
              if (error) setError(null);
              if (posted) setPosted(false);
            }}
            onKeyDown={(event) => {
              if ((event.metaKey || event.ctrlKey) && event.key === "Enter") {
                event.preventDefault();
                handlePost();
              }
            }}
            placeholder="Share a helpful update or ask a question…"
            maxLength={MAX_COMMENT_LENGTH}
            aria-invalid={error ? true : undefined}
            aria-describedby={error ? "community-comment-error" : undefined}
            className="mt-1.5"
          />
          {error && (
            <p
              id="community-comment-error"
              role="alert"
              className="mt-1.5 text-xs font-medium text-danger"
            >
              {error}
            </p>
          )}

          <div className="mt-3 flex flex-col-reverse gap-3 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-[11px] leading-relaxed text-muted">
              Comments are saved only in this browser and are not publicly
              transmitted.{" "}
              <span className="text-muted/80">
                {text.length}/{MAX_COMMENT_LENGTH}
              </span>
            </p>
            <div className="flex items-center gap-3">
              {posted && (
                <p
                  role="status"
                  className="whitespace-nowrap text-xs font-semibold text-success"
                >
                  Comment added.
                </p>
              )}
              <Button
                size="sm"
                onClick={handlePost}
                leftIcon={<Send className="size-3.5" aria-hidden="true" />}
              >
                Post Comment
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
