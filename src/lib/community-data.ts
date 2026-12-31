import { DEMO_MAP_ISSUES, type MapIssue, type MapStatusId } from "@/lib/city-map-data";
import { demoComplaints, type DemoComplaint } from "@/lib/dashboard-data";
import {
  ISSUE_CATEGORIES,
  type CategoryId,
  type SeverityId,
} from "@/lib/report-issue";
import { trackingStatusFromComplaintStatus } from "@/lib/tracking-data";

/**
 * Fictional demo content for the community feed.
 *
 * Every post reuses an existing fictional record so the complaint ID,
 * title, area, date and status stay consistent across the app:
 *  - 9 posts come from the city map demo issues (FMC-2026-002xx)
 *  - 3 posts come from the seeded demo complaints on the dashboard
 *    (FMC-2026-001xx)
 *
 * Support counts and comments below are invented for the hackathon
 * preview. They are not real public votes or official statements.
 */

export type CommunityComment = {
  id: string;
  author: string;
  /** Display label such as "29 Dec 2026" or "2 days ago". Demo content only. */
  time: string;
  text: string;
};

export type CommunityIssue = {
  /** Complaint ID, shared with the map or complaint record it comes from. */
  id: string;
  title: string;
  description: string;
  category: CategoryId;
  categoryLabel: string;
  area: string;
  reportedDate: string;
  status: MapStatusId;
  severity: SeverityId;
  /** Fictional demo support count, before any support from this browser. */
  baseSupport: number;
  /** Fictional demo comments. */
  comments: CommunityComment[];
  /** ID of the matching city map demo issue, when one exists. */
  mapIssueId: string | null;
  /** ID of the matching complaint tracking record, when one exists. */
  complaintId: string | null;
};

type CommunitySeed = {
  source: { kind: "map"; id: string } | { kind: "tracking"; id: string };
  baseSupport: number;
  /** Only needed for tracking-derived posts: the seeded dashboard records have no severity. */
  severity?: SeverityId;
  comments: CommunityComment[];
};

const SEEDS: CommunitySeed[] = [
  {
    source: { kind: "map", id: "FMC-2026-00214" },
    baseSupport: 67,
    comments: [
      {
        id: "c-00214-1",
        author: "Priya S.",
        time: "29 Dec 2026",
        text: "I hit this pothole on my scooter last week. It is worse after the evening rush.",
      },
      {
        id: "c-00214-2",
        author: "Karan T.",
        time: "28 Dec 2026",
        text: "It fills with water every time a tanker passes. It is hard to judge the depth.",
      },
      {
        id: "c-00214-3",
        author: "Meera J.",
        time: "27 Dec 2026",
        text: "Glad to see it is marked as in progress. Please share a photo once it is patched.",
      },
    ],
  },
  {
    source: { kind: "map", id: "FMC-2026-00213" },
    baseSupport: 36,
    comments: [
      {
        id: "c-00213-1",
        author: "Rahul M.",
        time: "28 Dec 2026",
        text: "The bin has been full since the weekend. Stray dogs tear the bags open at night.",
      },
      {
        id: "c-00213-2",
        author: "Anita G.",
        time: "27 Dec 2026",
        text: "Shopkeepers nearby have started keeping their waste inside because of the smell.",
      },
    ],
  },
  {
    source: { kind: "map", id: "FMC-2026-00212" },
    baseSupport: 52,
    comments: [
      {
        id: "c-00212-1",
        author: "Neha K.",
        time: "29 Dec 2026",
        text: "Water is still flowing across the service lane. The bus stop is slippery.",
      },
      {
        id: "c-00212-2",
        author: "Imran A.",
        time: "29 Dec 2026",
        text: "Children on bicycles keep skidding near the pool. This needs a quick fix.",
      },
    ],
  },
  {
    source: { kind: "map", id: "FMC-2026-00211" },
    baseSupport: 41,
    comments: [
      {
        id: "c-00211-1",
        author: "Sunita D.",
        time: "27 Dec 2026",
        text: "My mother twisted her ankle here on Tuesday. The gap between the slabs is wide.",
      },
      {
        id: "c-00211-2",
        author: "Deepak N.",
        time: "26 Dec 2026",
        text: "Wheelchair users have no choice but to move onto the road at this spot.",
      },
    ],
  },
  {
    source: { kind: "map", id: "FMC-2026-00206" },
    baseSupport: 19,
    comments: [
      {
        id: "c-00206-1",
        author: "Ritu C.",
        time: "28 Dec 2026",
        text: "It flickers all night. Two lights in the row are fine, only this one is a problem.",
      },
      {
        id: "c-00206-2",
        author: "Vikram R.",
        time: "26 Dec 2026",
        text: "The lane is otherwise well lit, so this should be a simple repair.",
      },
    ],
  },
  {
    source: { kind: "map", id: "FMC-2026-00209" },
    baseSupport: 84,
    comments: [
      {
        id: "c-00209-1",
        author: "Pooja B.",
        time: "26 Dec 2026",
        text: "Thank you for closing this. It was dangerous for children going to the park.",
      },
      {
        id: "c-00209-2",
        author: "Sahil W.",
        time: "27 Dec 2026",
        text: "I checked this morning. The new cover is in place and the paint is fresh.",
      },
    ],
  },
  {
    source: { kind: "map", id: "FMC-2026-00208" },
    baseSupport: 58,
    comments: [
      {
        id: "c-00208-1",
        author: "Aman V.",
        time: "29 Dec 2026",
        text: "Two cars stalled under the flyover today. The water is deeper on the left side.",
      },
      {
        id: "c-00208-2",
        author: "Karan T.",
        time: "29 Dec 2026",
        text: "The service road is the only option for e-rickshaws and they cannot pass.",
      },
    ],
  },
  {
    source: { kind: "map", id: "FMC-2026-00207" },
    baseSupport: 23,
    comments: [
      {
        id: "c-00207-1",
        author: "Meera J.",
        time: "26 Dec 2026",
        text: "One side is flat now, so bikes get a shock at night when they do not see it.",
      },
      {
        id: "c-00207-2",
        author: "Priya S.",
        time: "25 Dec 2026",
        text: "School buses cross here slowly. A fresh coat of paint would help until it is rebuilt.",
      },
    ],
  },
  {
    source: { kind: "map", id: "FMC-2026-00204" },
    baseSupport: 14,
    comments: [
      {
        id: "c-00204-1",
        author: "Sunita D.",
        time: "24 Dec 2026",
        text: "The bench near the third lamp post has loose legs. My grandfather stopped using it.",
      },
      {
        id: "c-00204-2",
        author: "Ritu C.",
        time: "23 Dec 2026",
        text: "A simple repair should be enough. The seat is still mostly in one piece.",
      },
    ],
  },
  {
    source: { kind: "tracking", id: "FMC-2026-00124" },
    severity: "high",
    baseSupport: 73,
    comments: [
      {
        id: "c-00124-1",
        author: "Vikram R.",
        time: "29 Dec 2026",
        text: "Saw a barricade and some workers around the spot yesterday. Good to see movement.",
      },
      {
        id: "c-00124-2",
        author: "Pooja B.",
        time: "27 Dec 2026",
        text: "Two-wheelers slow down suddenly here. I have seen two near misses this week.",
      },
    ],
  },
  {
    source: { kind: "tracking", id: "FMC-2026-00118" },
    severity: "medium",
    baseSupport: 45,
    comments: [
      {
        id: "c-00118-1",
        author: "Anita G.",
        time: "26 Dec 2026",
        text: "The spot looks clean now. The team also washed the area.",
      },
      {
        id: "c-00118-2",
        author: "Deepak N.",
        time: "27 Dec 2026",
        text: "Please keep a bin there so it does not pile up again.",
      },
    ],
  },
  {
    source: { kind: "tracking", id: "FMC-2026-00109" },
    severity: "medium",
    baseSupport: 31,
    comments: [
      {
        id: "c-00109-1",
        author: "Imran A.",
        time: "28 Dec 2026",
        text: "The whole corner is dark after sunset. Even a temporary light would help.",
      },
      {
        id: "c-00109-2",
        author: "Neha K.",
        time: "23 Dec 2026",
        text: "Women returning from the bus stop use phone torches to walk this lane.",
      },
    ],
  },
];

const mapIssues = new Map<string, MapIssue>(
  DEMO_MAP_ISSUES.map((issue) => [issue.id, issue])
);
const trackingRecords = new Map<string, DemoComplaint>(
  demoComplaints.map((record) => [record.id, record])
);

function categoryForLabel(label: string): { id: CategoryId; label: string } {
  return (
    ISSUE_CATEGORIES.find((item) => item.label === label) ?? {
      id: "other",
      label: label || "Other",
    }
  );
}

function buildIssue(seed: CommunitySeed): CommunityIssue | null {
  if (seed.source.kind === "map") {
    const issue = mapIssues.get(seed.source.id);
    if (!issue) return null;
    return {
      id: issue.id,
      title: issue.title,
      description: issue.description,
      category: issue.category,
      categoryLabel: issue.categoryLabel,
      area: issue.area,
      reportedDate: issue.reportedDate,
      status: issue.status,
      severity: issue.severity,
      baseSupport: seed.baseSupport,
      comments: seed.comments,
      mapIssueId: issue.id,
      complaintId: null,
    };
  }

  const record = trackingRecords.get(seed.source.id);
  if (!record) return null;
  const category = categoryForLabel(record.category);
  return {
    id: record.id,
    title: record.title,
    description: record.description,
    category: category.id,
    categoryLabel: category.label,
    area: record.location.split(",")[0]?.trim() || "Jaipur",
    reportedDate: record.date,
    status: trackingStatusFromComplaintStatus(record.status),
    severity: seed.severity ?? "medium",
    baseSupport: seed.baseSupport,
    comments: seed.comments,
    mapIssueId: null,
    complaintId: record.id,
  };
}

export const COMMUNITY_ISSUES: CommunityIssue[] = SEEDS.map(buildIssue).filter(
  (issue): issue is CommunityIssue => issue !== null
);

/** The seven civic categories offered as community filters. */
export const COMMUNITY_CATEGORIES = ISSUE_CATEGORIES.filter(
  (item) => item.id !== "other"
);

export function getCommunityIssue(id: string | null): CommunityIssue | null {
  if (!id) return null;
  return COMMUNITY_ISSUES.find((issue) => issue.id === id) ?? null;
}
