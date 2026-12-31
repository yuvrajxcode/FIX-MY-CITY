import type { Metadata } from "next";
import { FilePlus2 } from "lucide-react";
import { ComplaintsExperience } from "@/components/complaints/ComplaintsExperience";
import { ButtonLink } from "@/components/ui/Button";
import { PageHeader } from "@/components/ui/PageHeader";

export const metadata: Metadata = {
  title: "My Complaints",
  description:
    "Track the progress of reported civic issues and stay updated on what happens next.",
};

export default function ComplaintsPage() {
  return (
    <div className="flex flex-col gap-6 lg:gap-8">
      <PageHeader
        eyebrow="Citizen workspace"
        title="My Complaints"
        description="Track the progress of reported civic issues and stay updated on what happens next."
        actions={
          <ButtonLink
            href="/dashboard/report"
            leftIcon={<FilePlus2 className="size-4" aria-hidden="true" />}
          >
            Report New Issue
          </ButtonLink>
        }
      />
      <ComplaintsExperience />
    </div>
  );
}
