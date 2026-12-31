import type { Metadata } from "next";
import { LeaderboardExperience } from "@/components/leaderboard/LeaderboardExperience";
import { Badge } from "@/components/ui/Badge";
import { PageHeader } from "@/components/ui/PageHeader";

export const metadata: Metadata = {
  title: "Civic Leaderboard",
  description:
    "Recognising citizens who contribute to cleaner, safer and better neighbourhoods. Fictional demo profiles and points.",
};

export default function LeaderboardPage() {
  return (
    <div className="flex flex-col gap-6 lg:gap-8">
      <PageHeader
        eyebrow="Citizen workspace"
        title="Civic Champions"
        description="Recognising citizens who contribute to cleaner, safer and better neighbourhoods."
        actions={<Badge variant="neutral">Fictional demo profiles</Badge>}
      />
      <LeaderboardExperience />
    </div>
  );
}
