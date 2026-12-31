import {
  Building2,
  ClipboardList,
  FilePlus2,
  Inbox,
  LayoutDashboard,
  LifeBuoy,
  Map,
  PhoneCall,
  Route,
  Settings,
  Trophy,
  Users,
  type LucideIcon,
} from "lucide-react";

export type NavItem = {
  label: string;
  href: string;
  icon: LucideIcon;
  description: string;
};

export type NavSection = {
  title: string;
  items: NavItem[];
};

export const citizenNav: NavSection[] = [
  {
    title: "Workspace",
    items: [
      {
        label: "Overview",
        href: "/dashboard",
        icon: LayoutDashboard,
        description: "Your civic snapshot and recent activity.",
      },
      {
        label: "Report an Issue",
        href: "/dashboard/report",
        icon: FilePlus2,
        description: "Register a new complaint with photos and location.",
      },
      {
        label: "Explore City Map",
        href: "/dashboard/map",
        icon: Map,
        description: "See issues around the city on a live map.",
      },
      {
        label: "My Complaints",
        href: "/dashboard/complaints",
        icon: ClipboardList,
        description: "Track every complaint you submitted.",
      },
    ],
  },
  {
    title: "Community",
    items: [
      {
        label: "Community",
        href: "/dashboard/community",
        icon: Users,
        description: "Follow neighbourhood updates and priority polls.",
      },
      {
        label: "Safe Routes",
        href: "/dashboard/routes",
        icon: Route,
        description: "Find safer walking and transit routes.",
      },
      {
        label: "CityConnect",
        href: "/dashboard/cityconnect",
        icon: PhoneCall,
        description: "Helpline directory for city services.",
      },
      {
        label: "Civic Leaderboard",
        href: "/dashboard/leaderboard",
        icon: Trophy,
        description: "Celebrate citizens who drive change.",
      },
    ],
  },
];

export const citizenUtilityNav: NavItem[] = [
  {
    label: "Help & Support",
    href: "/dashboard/help",
    icon: LifeBuoy,
    description: "Answers to common questions about reporting and tracking.",
  },
  {
    label: "Settings",
    href: "/dashboard/settings",
    icon: Settings,
    description: "Manage your dashboard preferences and alerts.",
  },
];

export const authorityNav: NavSection[] = [
  {
    title: "Operations",
    items: [
      {
        label: "Overview",
        href: "/authority",
        icon: LayoutDashboard,
        description: "City-wide performance at a glance.",
      },
      {
        label: "Complaints",
        href: "/authority/complaints",
        icon: Inbox,
        description: "Review, assign and resolve incoming complaints.",
      },
      {
        label: "City Map",
        href: "/authority/map",
        icon: Map,
        description: "See mapped complaints with severity and status.",
      },
    ],
  },
  {
    title: "Insights",
    items: [
      {
        label: "Department Performance",
        href: "/authority/departments",
        icon: Building2,
        description: "Workload and progress for each department.",
      },
    ],
  },
];

export const citizenBasePath = "/dashboard";
export const authorityBasePath = "/authority";
