import {
  CircleCheck,
  FilePlus2,
  MessageSquareText,
  ThumbsUp,
  type LucideIcon,
} from "lucide-react";
import { CITY_AREAS } from "@/lib/cityconnect-data";
import { COMMUNITY_ISSUES } from "@/lib/community-data";
import type { LocalCommentMap } from "@/lib/community-store";
import type { StoredComplaint } from "@/lib/report-issue";
import { trackingStatusFromComplaintStatus } from "@/lib/tracking-data";

/**
 * Fictional demo data for the Civic Leaderboard.
 *
 * Every contributor below is invented. The names are display labels only
 * and do not describe real people. Points are always calculated from the
 * activity counts with the demo rules below, never stored as fixed numbers,
 * so the ranking stays consistent when a period changes.
 */

export type LeaderboardPeriod = "overall" | "month" | "week";

export const LEADERBOARD_PERIODS: { id: LeaderboardPeriod; label: string }[] = [
  { id: "overall", label: "Overall" },
  { id: "month", label: "This Month" },
  { id: "week", label: "This Week" },
];

/** Illustrative demo scoring rules. */
export const POINT_RULES: {
  id: string;
  label: string;
  points: number;
  note: string;
  icon: LucideIcon;
  tone: string;
}[] = [
  {
    id: "report",
    label: "Reporting a useful civic issue",
    points: 10,
    note: "Counts once per unique complaint ID. Repeated reports of the same ID do not add points.",
    icon: FilePlus2,
    tone: "bg-brand-soft text-brand",
  },
  {
    id: "support",
    label: "Supporting a community issue",
    points: 2,
    note: "One support per issue per browser. Supporting, removing and adding again counts once.",
    icon: ThumbsUp,
    tone: "bg-accent-soft text-[#4c6b12]",
  },
  {
    id: "comment",
    label: "Adding a constructive community comment",
    points: 1,
    note: "Empty comments are rejected. Spam or repeated comments should not be posted.",
    icon: MessageSquareText,
    tone: "bg-info-soft text-info",
  },
  {
    id: "resolved",
    label: "Confirmed issue resolution",
    points: 15,
    note: "Only added when the record itself shows the issue as Resolved. Never granted in advance.",
    icon: CircleCheck,
    tone: "bg-success-soft text-success",
  },
];

export type CivicActivity = {
  /** Unique civic issues reported. */
  reports: number;
  /** Issues currently supported (duplicates removed). */
  supports: number;
  /** Constructive comments added. */
  comments: number;
  /** Issues whose record shows a confirmed resolution. */
  resolved: number;
};

export const EMPTY_ACTIVITY: CivicActivity = {
  reports: 0,
  supports: 0,
  comments: 0,
  resolved: 0,
};

/** Civic points under the demo scoring rules. */
export function calculateCivicPoints(activity: CivicActivity): number {
  return (
    activity.reports * 10 +
    activity.supports * 2 +
    activity.comments * 1 +
    activity.resolved * 15
  );
}

/** Point total without the resolution bonus, used for the live breakdown. */
export function activityBreakdown(activity: CivicActivity) {
  return {
    reports: activity.reports * 10,
    supports: activity.supports * 2,
    comments: activity.comments * 1,
    resolved: activity.resolved * 15,
    points: calculateCivicPoints(activity),
  };
}

/** Reports + supports + comments (resolution is a status, not an action). */
export function countContributions(activity: CivicActivity): number {
  return activity.reports + activity.supports + activity.comments;
}

/* ---------- Fictional demo contributors ---------- */

export type DemoContributor = {
  id: string;
  name: string;
  neighbourhood: (typeof CITY_AREAS)[number];
  /** Invented demo activity for each period. */
  activity: Record<LeaderboardPeriod, CivicActivity>;
};

export const DEMO_CONTRIBUTORS: DemoContributor[] = [
  {
    id: "c01",
    name: "Ishita R.",
    neighbourhood: "Vaishali Nagar",
    activity: {
      overall: { reports: 9, supports: 26, comments: 38, resolved: 4 },
      month: { reports: 2, supports: 6, comments: 9, resolved: 1 },
      week: { reports: 0, supports: 2, comments: 3, resolved: 0 },
    },
  },
  {
    id: "c02",
    name: "Arjun P.",
    neighbourhood: "Mansarovar",
    activity: {
      overall: { reports: 8, supports: 22, comments: 31, resolved: 3 },
      month: { reports: 1, supports: 5, comments: 7, resolved: 0 },
      week: { reports: 1, supports: 2, comments: 2, resolved: 0 },
    },
  },
  {
    id: "c03",
    name: "Kavya M.",
    neighbourhood: "Malviya Nagar",
    activity: {
      overall: { reports: 7, supports: 24, comments: 27, resolved: 3 },
      month: { reports: 2, supports: 7, comments: 8, resolved: 1 },
      week: { reports: 0, supports: 1, comments: 2, resolved: 0 },
    },
  },
  {
    id: "c04",
    name: "Devansh T.",
    neighbourhood: "Jagatpura",
    activity: {
      overall: { reports: 6, supports: 19, comments: 24, resolved: 2 },
      month: { reports: 1, supports: 4, comments: 6, resolved: 0 },
      week: { reports: 1, supports: 3, comments: 3, resolved: 0 },
    },
  },
  {
    id: "c05",
    name: "Nandini S.",
    neighbourhood: "C-Scheme",
    activity: {
      overall: { reports: 5, supports: 17, comments: 22, resolved: 2 },
      month: { reports: 2, supports: 6, comments: 5, resolved: 0 },
      week: { reports: 1, supports: 2, comments: 3, resolved: 0 },
    },
  },
  {
    id: "c06",
    name: "Raghav B.",
    neighbourhood: "Raja Park",
    activity: {
      overall: { reports: 5, supports: 14, comments: 19, resolved: 1 },
      month: { reports: 1, supports: 3, comments: 4, resolved: 0 },
      week: { reports: 1, supports: 1, comments: 2, resolved: 0 },
    },
  },
  {
    id: "c07",
    name: "Simran K.",
    neighbourhood: "Tonk Road",
    activity: {
      overall: { reports: 4, supports: 15, comments: 16, resolved: 1 },
      month: { reports: 2, supports: 5, comments: 6, resolved: 1 },
      week: { reports: 0, supports: 3, comments: 2, resolved: 0 },
    },
  },
  {
    id: "c08",
    name: "Yash D.",
    neighbourhood: "Shyam Nagar",
    activity: {
      overall: { reports: 4, supports: 11, comments: 14, resolved: 1 },
      month: { reports: 1, supports: 3, comments: 3, resolved: 0 },
      week: { reports: 1, supports: 2, comments: 2, resolved: 0 },
    },
  },
  {
    id: "c09",
    name: "Tara N.",
    neighbourhood: "Vaishali Nagar",
    activity: {
      overall: { reports: 3, supports: 12, comments: 13, resolved: 1 },
      month: { reports: 1, supports: 4, comments: 4, resolved: 0 },
      week: { reports: 0, supports: 2, comments: 2, resolved: 0 },
    },
  },
  {
    id: "c10",
    name: "Om V.",
    neighbourhood: "Mansarovar",
    activity: {
      overall: { reports: 3, supports: 9, comments: 11, resolved: 0 },
      month: { reports: 1, supports: 2, comments: 3, resolved: 0 },
      week: { reports: 0, supports: 1, comments: 1, resolved: 0 },
    },
  },
  {
    id: "c11",
    name: "Aisha F.",
    neighbourhood: "Malviya Nagar",
    activity: {
      overall: { reports: 2, supports: 8, comments: 9, resolved: 0 },
      month: { reports: 1, supports: 3, comments: 2, resolved: 0 },
      week: { reports: 1, supports: 1, comments: 1, resolved: 0 },
    },
  },
  {
    id: "c12",
    name: "Pranav J.",
    neighbourhood: "Jagatpura",
    activity: {
      overall: { reports: 2, supports: 5, comments: 7, resolved: 0 },
      month: { reports: 0, supports: 2, comments: 2, resolved: 0 },
      week: { reports: 0, supports: 0, comments: 1, resolved: 0 },
    },
  },
];

export type RankedContributor = {
  rank: number;
  id: string;
  name: string;
  neighbourhood: string;
  points: number;
  contributions: number;
  supports: number;
  reports: number;
  comments: number;
  resolved: number;
  activity: CivicActivity;
};

/**
 * Rank contributors for one period. Points come from the activity counts.
 * Ties go to more reports, then to name order, so the result is stable.
 */
export function getRanking(period: LeaderboardPeriod): RankedContributor[] {
  return DEMO_CONTRIBUTORS.map((person) => {
    const activity = person.activity[period];
    return {
      id: person.id,
      name: person.name,
      neighbourhood: person.neighbourhood,
      points: calculateCivicPoints(activity),
      contributions: countContributions(activity),
      supports: activity.supports,
      reports: activity.reports,
      comments: activity.comments,
      resolved: activity.resolved,
      activity,
    };
  })
    .sort(
      (a, b) =>
        b.points - a.points ||
        b.reports - a.reports ||
        a.name.localeCompare(b.name)
    )
    .map((person, index) => ({ ...person, rank: index + 1 }));
}

export type LeaderboardStats = {
  participants: number;
  contributions: number;
  supports: number;
  neighbourhoods: number;
  resolved: number;
};

/** Overview numbers, always calculated from the overall demo activity. */
export function getLeaderboardStats(): LeaderboardStats {
  const overall = DEMO_CONTRIBUTORS.map((person) => person.activity.overall);
  return {
    participants: DEMO_CONTRIBUTORS.length,
    contributions: overall.reduce(
      (sum, activity) => sum + countContributions(activity),
      0
    ),
    supports: overall.reduce((sum, activity) => sum + activity.supports, 0),
    neighbourhoods: new Set(
      DEMO_CONTRIBUTORS.map((person) => person.neighbourhood)
    ).size,
    resolved: overall.reduce((sum, activity) => sum + activity.resolved, 0),
  };
}

/* ---------- Local browser contribution ---------- */

export type MyContribution = CivicActivity & {
  points: number;
  /** True when the browser has no local complaints, supports or comments. */
  isEmpty: boolean;
};

/**
 * Count the current browser's own demo activity from the Task 04 complaint
 * store and the community support and comment stores.
 *
 * Records are deduplicated by ID, stale support IDs are ignored, and
 * resolved points are added only for saved complaints whose status is
 * "resolved".
 */
export function getMyContribution(
  localComplaints: StoredComplaint[],
  supportedIds: string[],
  comments: LocalCommentMap
): MyContribution {
  const knownIssueIds = new Set(COMMUNITY_ISSUES.map((issue) => issue.id));

  const uniqueComplaints = new Map<string, StoredComplaint>();
  localComplaints.forEach((record) => {
    if (record && typeof record.id === "string" && !uniqueComplaints.has(record.id)) {
      uniqueComplaints.set(record.id, record);
    }
  });

  const reported = uniqueComplaints.size;
  const resolved = Array.from(uniqueComplaints.values()).filter(
    (record) =>
      trackingStatusFromComplaintStatus(record.status) === "resolved"
  ).length;

  const supports = new Set(
    supportedIds.filter((id) => knownIssueIds.has(id))
  ).size;

  const seenComments = new Set<string>();
  Object.entries(comments).forEach(([issueId, list]) => {
    if (!knownIssueIds.has(issueId) || !Array.isArray(list)) return;
    list.forEach((comment) => {
      if (comment && typeof comment.id === "string" && comment.text?.trim()) {
        seenComments.add(comment.id);
      }
    });
  });
  const commentCount = seenComments.size;

  const activity: CivicActivity = {
    reports: reported,
    supports,
    comments: commentCount,
    resolved,
  };

  return {
    ...activity,
    points: calculateCivicPoints(activity),
    isEmpty: reported + supports + commentCount === 0,
  };
}
