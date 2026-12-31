/**
 * Browser-only stores for the community page:
 *  - which demo issues this browser supports
 *  - comments added from the discussion view
 *
 * Both are kept in localStorage, guarded against blocked storage and
 * malformed values, and exposed through useSyncExternalStore snapshots.
 */

export const MAX_COMMENT_LENGTH = 500;

export type LocalComment = {
  id: string;
  issueId: string;
  text: string;
  createdAt: string;
};

export type LocalCommentMap = Record<string, LocalComment[]>;

const SUPPORT_KEY = "fmc-community-support";
const COMMENTS_KEY = "fmc-community-comments";

const EMPTY_SUPPORT: string[] = [];
const EMPTY_COMMENTS: LocalCommentMap = {};

/* ---------- Support store ---------- */

let supportRaw: string | null | undefined = undefined;
let supportCache: string[] = EMPTY_SUPPORT;
const supportListeners = new Set<() => void>();

function parseSupport(raw: string | null): string[] {
  if (!raw) return EMPTY_SUPPORT;
  try {
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) return EMPTY_SUPPORT;
    const ids = Array.from(
      new Set(parsed.filter((item): item is string => typeof item === "string" && item.length > 0))
    );
    return ids.length > 0 ? ids : EMPTY_SUPPORT;
  } catch {
    return EMPTY_SUPPORT;
  }
}

export function getSupportedIds(): string[] {
  if (typeof window === "undefined") return EMPTY_SUPPORT;
  let raw: string | null = null;
  try {
    raw = window.localStorage.getItem(SUPPORT_KEY);
  } catch {
    raw = null;
  }
  if (raw === supportRaw) return supportCache;
  supportRaw = raw;
  supportCache = parseSupport(raw);
  return supportCache;
}

export function getServerSupportedIds(): string[] {
  return EMPTY_SUPPORT;
}

export function subscribeSupport(onChange: () => void): () => void {
  supportListeners.add(onChange);
  window.addEventListener("storage", onChange);
  return () => {
    supportListeners.delete(onChange);
    window.removeEventListener("storage", onChange);
  };
}

/** Add or remove this browser's support for one issue. Returns the new state. */
export function toggleSupport(issueId: string): boolean {
  const current = getSupportedIds();
  const exists = current.includes(issueId);
  const next = exists
    ? current.filter((id) => id !== issueId)
    : [...current, issueId];
  try {
    const serialized = JSON.stringify(next);
    window.localStorage.setItem(SUPPORT_KEY, serialized);
    supportRaw = serialized;
  } catch {
    // Storage blocked: keep the change in memory for this tab.
    supportRaw = null;
  }
  supportCache = next;
  supportListeners.forEach((listener) => listener());
  return !exists;
}

/* ---------- Comments store ---------- */

let commentsRaw: string | null | undefined = undefined;
let commentsCache: LocalCommentMap = EMPTY_COMMENTS;
const commentsListeners = new Set<() => void>();

function isLocalComment(value: unknown): value is LocalComment {
  if (typeof value !== "object" || value === null) return false;
  const item = value as Record<string, unknown>;
  return (
    typeof item.id === "string" &&
    typeof item.issueId === "string" &&
    typeof item.text === "string" &&
    item.text.trim().length > 0 &&
    typeof item.createdAt === "string"
  );
}

function parseComments(raw: string | null): LocalCommentMap {
  if (!raw) return EMPTY_COMMENTS;
  try {
    const parsed: unknown = JSON.parse(raw);
    if (typeof parsed !== "object" || parsed === null || Array.isArray(parsed)) {
      return EMPTY_COMMENTS;
    }
    const result: LocalCommentMap = {};
    Object.entries(parsed as Record<string, unknown>).forEach(
      ([issueId, list]) => {
        if (!issueId || !Array.isArray(list)) return;
        const valid = list.filter(isLocalComment);
        if (valid.length > 0) result[issueId] = valid;
      }
    );
    return Object.keys(result).length > 0 ? result : EMPTY_COMMENTS;
  } catch {
    return EMPTY_COMMENTS;
  }
}

export function getLocalComments(): LocalCommentMap {
  if (typeof window === "undefined") return EMPTY_COMMENTS;
  let raw: string | null = null;
  try {
    raw = window.localStorage.getItem(COMMENTS_KEY);
  } catch {
    raw = null;
  }
  if (raw === commentsRaw) return commentsCache;
  commentsRaw = raw;
  commentsCache = parseComments(raw);
  return commentsCache;
}

export function getServerLocalComments(): LocalCommentMap {
  return EMPTY_COMMENTS;
}

export function subscribeComments(onChange: () => void): () => void {
  commentsListeners.add(onChange);
  window.addEventListener("storage", onChange);
  return () => {
    commentsListeners.delete(onChange);
    window.removeEventListener("storage", onChange);
  };
}

/**
 * Save a comment for one issue in this browser.
 * Returns null for an empty or too-long comment.
 */
export function addLocalComment(
  issueId: string,
  text: string
): LocalComment | null {
  const trimmed = text.trim();
  if (!trimmed || trimmed.length > MAX_COMMENT_LENGTH) return null;

  const current = getLocalComments();
  const comment: LocalComment = {
    id: `local-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
    issueId,
    text: trimmed,
    createdAt: new Date().toISOString(),
  };
  const next: LocalCommentMap = {
    ...current,
    [issueId]: [...(current[issueId] ?? []), comment],
  };

  try {
    const serialized = JSON.stringify(next);
    window.localStorage.setItem(COMMENTS_KEY, serialized);
    commentsRaw = serialized;
  } catch {
    // Storage blocked: keep the comment in memory for this tab.
    commentsRaw = null;
  }
  commentsCache = next;
  commentsListeners.forEach((listener) => listener());
  return comment;
}

export function formatCommentTime(iso: string): string {
  const parsed = new Date(iso);
  if (Number.isNaN(parsed.getTime())) return "Just now";
  return new Intl.DateTimeFormat("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
    hour: "numeric",
    minute: "2-digit",
  }).format(parsed);
}
