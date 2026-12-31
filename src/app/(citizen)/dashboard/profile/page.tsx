import type { Metadata } from "next";
import { UserRound } from "lucide-react";
import { ModulePlaceholder } from "@/components/dashboard/ModulePlaceholder";

export const metadata: Metadata = { title: "Your Profile" };

export default function ProfilePage() {
  return (
    <ModulePlaceholder
      title="Your Profile"
      description="Your citizen profile details and civic identity."
      icon={UserRound}
      planned="Profile details, badges and citizen verification arrive in the next build phase."
    />
  );
}
