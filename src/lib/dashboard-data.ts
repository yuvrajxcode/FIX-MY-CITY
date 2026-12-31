import type { ComplaintStatus } from "@/components/ui/Badge";

/**
 * Local demonstration data for the citizen dashboard.
 * These records are fictional preview content, not real municipal data.
 */

export type DemoComplaint = {
  id: string;
  title: string;
  location: string;
  category: string;
  status: ComplaintStatus;
  date: string;
  description: string;
  lastUpdate: string;
  timeline: { label: string; date: string; done: boolean }[];
};

export const demoComplaints: DemoComplaint[] = [
  {
    id: "FMC-2026-00124",
    title: "Major pothole on main road",
    location: "Vaishali Nagar, Jaipur",
    category: "Road & Potholes",
    status: "in_progress",
    date: "27 Dec 2026",
    description:
      "A large pothole near the main road crossing is slowing down traffic and is unsafe for two-wheelers, especially after dark.",
    lastUpdate: "Assigned to the Roads & Public Works team · 2 days ago",
    timeline: [
      { label: "Complaint submitted", date: "27 Dec 2026", done: true },
      { label: "Assigned to Roads department", date: "28 Dec 2026", done: true },
      { label: "Work in progress", date: "29 Dec 2026", done: true },
      { label: "Resolved", date: "Pending", done: false },
    ],
  },
  {
    id: "FMC-2026-00118",
    title: "Garbage accumulation near market",
    location: "Mansarovar, Jaipur",
    category: "Garbage & Sanitation",
    status: "resolved",
    date: "24 Dec 2026",
    description:
      "Waste had been piling up beside the market entrance for over a week. It was blocking part of the footpath and attracting stray animals.",
    lastUpdate: "Cleared by the sanitation team · 26 Dec 2026",
    timeline: [
      { label: "Complaint submitted", date: "24 Dec 2026", done: true },
      { label: "Assigned to Sanitation department", date: "24 Dec 2026", done: true },
      { label: "Clean-up completed", date: "26 Dec 2026", done: true },
      { label: "Resolved and verified", date: "26 Dec 2026", done: true },
    ],
  },
  {
    id: "FMC-2026-00109",
    title: "Streetlight not working",
    location: "Malviya Nagar, Jaipur",
    category: "Streetlights",
    status: "assigned",
    date: "21 Dec 2026",
    description:
      "The streetlight at the corner of the lane has been dark for five nights. The stretch feels unsafe for pedestrians after sunset.",
    lastUpdate: "Assigned to the Streetlighting team · 22 Dec 2026",
    timeline: [
      { label: "Complaint submitted", date: "21 Dec 2026", done: true },
      { label: "Assigned to Streetlighting team", date: "22 Dec 2026", done: true },
      { label: "Work in progress", date: "Pending", done: false },
      { label: "Resolved", date: "Pending", done: false },
    ],
  },
];

export type NeighbourhoodIssue = {
  id: string;
  title: string;
  category: string;
  area: string;
  supporters: number;
  status: { label: string; variant: "brand" | "warning" | "neutral" };
};

export const neighbourhoodIssues: NeighbourhoodIssue[] = [
  {
    id: "N-311",
    title: "Open drainage near Jagatpura",
    category: "Drainage",
    area: "Jagatpura, Jaipur",
    supporters: 64,
    status: { label: "In Progress", variant: "brand" },
  },
  {
    id: "N-302",
    title: "Water leakage in Mansarovar",
    category: "Water Leakage",
    area: "Mansarovar, Jaipur",
    supporters: 48,
    status: { label: "Under Review", variant: "warning" },
  },
  {
    id: "N-296",
    title: "Damaged footpath in Vaishali Nagar",
    category: "Public Infrastructure",
    area: "Vaishali Nagar, Jaipur",
    supporters: 37,
    status: { label: "Open", variant: "neutral" },
  },
];

export type PollOption = {
  id: string;
  label: string;
  baseVotes: number;
};

export const pollQuestion =
  "Which issue should be addressed first in your neighbourhood?";

export const pollOptions: PollOption[] = [
  { id: "roads", label: "Road repairs", baseVotes: 142 },
  { id: "garbage", label: "Garbage collection", baseVotes: 96 },
  { id: "streetlights", label: "Streetlight repairs", baseVotes: 78 },
];

export type ActivityItem = {
  id: string;
  title: string;
  detail: string;
  time: string;
  icon: "submitted" | "assigned" | "resolved" | "poll";
  tone: "brand" | "info" | "success" | "accent";
};

export const recentActivity: ActivityItem[] = [
  {
    id: "a1",
    title: "Community poll participation",
    detail: "You voted for road repairs in the Ward 12 priority poll.",
    time: "28 Dec 2026 · 9:05 AM",
    icon: "poll",
    tone: "accent",
  },
  {
    id: "a2",
    title: "Complaint submitted",
    detail: "Reported a major pothole on the main road, Vaishali Nagar.",
    time: "27 Dec 2026 · 10:42 AM",
    icon: "submitted",
    tone: "brand",
  },
  {
    id: "a3",
    title: "Reported issue marked resolved",
    detail: "Garbage accumulation near market was cleared and verified.",
    time: "26 Dec 2026 · 5:20 PM",
    icon: "resolved",
    tone: "success",
  },
  {
    id: "a4",
    title: "Complaint assigned to a department",
    detail: "FMC-2026-00109 went to the Streetlighting team.",
    time: "22 Dec 2026 · 3:15 PM",
    icon: "assigned",
    tone: "info",
  },
];

export const civicContribution = {
  points: 240,
  reported: 12,
  votes: 18,
  rank: "#24",
};
