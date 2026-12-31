import type { Metadata } from "next";
import { FilePlus2 } from "lucide-react";
import { CommunityExperience } from "@/components/community/CommunityExperience";
import { ButtonLink } from "@/components/ui/Button";
import { PageHeader } from "@/components/ui/PageHeader";

export const metadata: Metadata = {
  title: "Community Issues",
  description:
    "Your neighbourhood. Your voice. Your collective impact. Support demo civic issues around Jaipur and join the discussion.",
};

export default function CommunityPage() {
  return (
    <div className="flex flex-col gap-6 lg:gap-8">
      <PageHeader
        eyebrow="Citizen workspace"
        title="Community Issues"
        description="Your neighbourhood. Your voice. Your collective impact."
        actions={
          <ButtonLink
            href="/dashboard/report"
            leftIcon={<FilePlus2 className="size-4" aria-hidden="true" />}
          >
            Report an Issue
          </ButtonLink>
        }
      />
      <CommunityExperience />
    </div>
  );
}
