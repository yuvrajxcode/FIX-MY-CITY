/**
 * Tiny session store for the demo community poll.
 * Keeps a single vote per browser session and lets components
 * subscribe through useSyncExternalStore.
 */

const STORAGE_KEY = "fmc-ward12-poll-vote";

const listeners = new Set<() => void>();

export function subscribePollVote(onChange: () => void): () => void {
  listeners.add(onChange);
  window.addEventListener("storage", onChange);
  return () => {
    listeners.delete(onChange);
    window.removeEventListener("storage", onChange);
  };
}

export function getPollVote(): string | null {
  if (typeof window === "undefined") return null;
  try {
    return window.sessionStorage.getItem(STORAGE_KEY);
  } catch {
    return null;
  }
}

export function getServerPollVote(): string | null {
  return null;
}

export function setPollVote(optionId: string): void {
  try {
    window.sessionStorage.setItem(STORAGE_KEY, optionId);
  } catch {
    // Storage can be blocked; the in-memory listeners still update this tab.
  }
  listeners.forEach((listener) => listener());
}
