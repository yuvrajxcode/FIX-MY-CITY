import {
  Accessibility,
  Ambulance,
  Baby,
  Building2,
  Construction,
  Droplets,
  Flame,
  HeartHandshake,
  Lightbulb,
  Shield,
  Siren,
  Trash2,
  Waves,
  type LucideIcon,
} from "lucide-react";
import { DEMO_MAP_ISSUES, getMapCategory } from "@/lib/city-map-data";
import { ISSUE_CATEGORIES, type CategoryId } from "@/lib/report-issue";

/**
 * Data for the CityConnect helpline and department directory.
 *
 * Two clearly separated kinds of information live here:
 *
 * 1. Public helpline numbers. These are all-India numbers checked against
 *    official Government of India sources on HELPLINE_LAST_VERIFIED.
 *    Some services are run by state governments and can vary by state;
 *    each card says so.
 *
 * 2. Municipal departments and Jaipur area profiles. These are a demo
 *    directory only. No departmental phone number, email address or
 *    office contact has been verified, so every department shows
 *    "Contact information not available". Area facts are counted from
 *    the fictional demo issues used on the city map.
 */

export const HELPLINE_LAST_VERIFIED = "30 Dec 2026";

export type Helpline = {
  id: string;
  service: string;
  number: string;
  description: string;
  /** Applicability or state-variation note shown on the card. */
  note: string;
  icon: LucideIcon;
  /** Tailwind classes for the icon tile. */
  tone: string;
  /** Where the number was checked. */
  source: string;
};

export const HELPLINES: Helpline[] = [
  {
    id: "emergency",
    service: "Emergency Response",
    number: "112",
    description:
      "One number for police, fire, ambulance and other emergencies anywhere in India.",
    note: "Operated under the Emergency Response Support System (ERSS). Available in all States and Union Territories.",
    icon: Siren,
    tone: "bg-danger-soft text-danger",
    source: "Ministry of Home Affairs · 112.gov.in",
  },
  {
    id: "ambulance",
    service: "Ambulance",
    number: "108",
    description:
      "Emergency ambulance dispatch for accidents, cardiac events and other medical emergencies.",
    note: "Run by state health services. Availability can vary by state. If 108 does not connect, call 112.",
    icon: Ambulance,
    tone: "bg-success-soft text-success",
    source: "National Health Mission, state health departments · services.india.gov.in",
  },
  {
    id: "fire",
    service: "Fire Services",
    number: "101",
    description:
      "Fire and rescue services for fires, building collapses and other rescue operations.",
    note: "Run by state and Union Territory fire services. 101 is being merged into 112 in many states.",
    icon: Flame,
    tone: "bg-warning-soft text-warning",
    source: "State and UT fire services · services.india.gov.in",
  },
  {
    id: "police",
    service: "Police",
    number: "100",
    description:
      "Police control room for crime, law and order, and public safety emergencies.",
    note: "Run by state and Union Territory police. 100 is still answered alongside 112 in many states.",
    icon: Shield,
    tone: "bg-info-soft text-info",
    source: "State and UT police · services.india.gov.in",
  },
  {
    id: "women",
    service: "Women Helpline",
    number: "181",
    description:
      "Support for women facing violence, harassment or distress, with links to counselling and shelter services.",
    note: "Run with the Ministry of Women and Child Development. Connected to 112 in most States and UTs. Call 112 if 181 does not connect.",
    icon: HeartHandshake,
    tone: "bg-accent-soft text-[#4c6b12]",
    source: "Ministry of Women and Child Development · wcd.gov.in, ncw.gov.in",
  },
  {
    id: "child",
    service: "Child Helpline",
    number: "1098",
    description:
      "Free, round-the-clock helpline for children who need care, protection or help in an emergency.",
    note: "Run by CHILDLINE India with the Ministry of Women and Child Development.",
    icon: Baby,
    tone: "bg-brand-soft text-brand",
    source: "CHILDLINE India, Ministry of Women and Child Development · ncw.gov.in",
  },
];

/* ---------- Municipal departments (demo directory) ---------- */

export type DepartmentId = Exclude<CategoryId, "other">;

export type Department = {
  id: DepartmentId;
  name: string;
  responsibility: string;
  /** Examples of the work this department handles. */
  handles: string[];
  /** Related complaint categories from the report form. */
  categories: CategoryId[];
  /**
   * Verified official contact, only when one has been checked.
   * Left null for every department here: none could be verified, so the
   * UI shows "Contact information not available".
   */
  contact: { phone?: string; email?: string } | null;
  icon: LucideIcon;
  /** Marker colour from the city map category, used for the icon tile. */
  color: string;
};

export const DEPARTMENTS: Department[] = [
  {
    id: "roads",
    name: "Road Maintenance",
    responsibility:
      "Repairs and upkeep of city roads, potholes, speed breakers and road markings.",
    handles: [
      "Potholes and broken road surfaces",
      "Damaged speed breakers",
      "Road markings and signs on carriageways",
    ],
    categories: ["roads"],
    contact: null,
    icon: Construction,
    color: getMapCategory("roads").color,
  },
  {
    id: "water",
    name: "Water Supply",
    responsibility:
      "Drinking water supply, pipelines, public taps and tanker requests.",
    handles: [
      "Leaking pipelines and public taps",
      "No supply or low water pressure",
      "Suspected contaminated water",
    ],
    categories: ["water"],
    contact: null,
    icon: Droplets,
    color: getMapCategory("water").color,
  },
  {
    id: "garbage",
    name: "Garbage & Sanitation",
    responsibility:
      "Waste collection, community bins, street sweeping and public toilet upkeep.",
    handles: [
      "Overflowing bins and waste piles",
      "Missed door-to-door waste collection",
      "Street cleaning and public toilet upkeep",
    ],
    categories: ["garbage"],
    contact: null,
    icon: Trash2,
    color: getMapCategory("garbage").color,
  },
  {
    id: "streetlights",
    name: "Streetlights",
    responsibility:
      "Installation and repair of streetlights on public roads, lanes and parks.",
    handles: [
      "Lights that are not working or keep flickering",
      "Dark stretches and damaged poles",
      "Requests for new streetlights",
    ],
    categories: ["streetlights"],
    contact: null,
    icon: Lightbulb,
    color: getMapCategory("streetlights").color,
  },
  {
    id: "drainage",
    name: "Drainage & Sewage",
    responsibility:
      "Storm water drains, sewer lines, manhole covers and waste water overflow.",
    handles: [
      "Blocked or overflowing drains",
      "Open or missing manhole covers",
      "Sewage leakage and waterlogging",
    ],
    categories: ["drainage"],
    contact: null,
    icon: Waves,
    color: getMapCategory("drainage").color,
  },
  {
    id: "infrastructure",
    name: "Public Infrastructure",
    responsibility:
      "Parks, benches, public buildings, railings and other civic amenities.",
    handles: [
      "Damaged benches and park equipment",
      "Broken public structures and railings",
      "Requests for civic amenities",
    ],
    categories: ["infrastructure"],
    contact: null,
    icon: Building2,
    color: getMapCategory("infrastructure").color,
  },
  {
    id: "footpath",
    name: "Footpath & Accessibility",
    responsibility:
      "Footpaths, ramps, kerbs and pedestrian crossings, with a focus on accessibility.",
    handles: [
      "Broken or uneven footpath slabs",
      "Missing ramps and kerb cuts",
      "Pedestrian crossing and accessibility barriers",
    ],
    categories: ["footpath"],
    contact: null,
    icon: Accessibility,
    color: getMapCategory("footpath").color,
  },
];

export function getDepartment(id: DepartmentId | null): Department | null {
  if (!id) return null;
  return DEPARTMENTS.find((item) => item.id === id) ?? null;
}

export function categoryLabel(id: CategoryId): string {
  return ISSUE_CATEGORIES.find((item) => item.id === id)?.label ?? "Other";
}

/* ---------- Jaipur area directory (demo profiles) ---------- */

export const CITY_AREAS = [
  "Vaishali Nagar",
  "Mansarovar",
  "Malviya Nagar",
  "Jagatpura",
  "C-Scheme",
  "Raja Park",
  "Tonk Road",
  "Shyam Nagar",
] as const;

export type CityArea = (typeof CITY_AREAS)[number];

export type AreaCategoryCount = {
  id: DepartmentId;
  label: string;
  count: number;
};

export type AreaProfile = {
  name: CityArea;
  /** Demo issues from the fictional city map that sit in this area. */
  demoIssueCount: number;
  reported: number;
  active: number;
  resolved: number;
  categories: AreaCategoryCount[];
  departmentIds: DepartmentId[];
};

/**
 * Build a demo profile for one area from the fictional map issues.
 * Nothing here is official area or ward data.
 */
export function getAreaProfile(name: CityArea): AreaProfile {
  const issues = DEMO_MAP_ISSUES.filter((issue) => issue.area === name);
  const counts = new Map<DepartmentId, number>();
  issues.forEach((issue) => {
    const id = issue.category as DepartmentId;
    counts.set(id, (counts.get(id) ?? 0) + 1);
  });
  const categories: AreaCategoryCount[] = Array.from(counts.entries()).map(
    ([id, count]) => ({
      id,
      label: getMapCategory(id).label,
      count,
    })
  );
  return {
    name,
    demoIssueCount: issues.length,
    reported: issues.filter((issue) => issue.status === "reported").length,
    active: issues.filter(
      (issue) => issue.status === "assigned" || issue.status === "in_progress"
    ).length,
    resolved: issues.filter((issue) => issue.status === "resolved").length,
    categories,
    departmentIds: categories.map((item) => item.id),
  };
}
