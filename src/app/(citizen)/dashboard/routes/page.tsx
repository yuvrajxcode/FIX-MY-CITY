import type { Metadata } from "next";
import { Accessibility } from "lucide-react";
import { SafeRoutesExperience } from "@/components/routes/SafeRoutesExperience";
import { ButtonLink } from "@/components/ui/Button";
import { PageHeader } from "@/components/ui/PageHeader";

export const metadata: Metadata = {
  title: "Safe & Accessible Routes",
  description:
    "Explore illustrative accessibility reports and demo route segments around Jaipur. A demo experience, not live navigation.",
};

export default function SafeRoutesPage() {
  return (
    <div className="flex flex-col gap-6 lg:gap-8">
      <PageHeader
        eyebrow="Citizen workspace"
        title="Safe & Accessible Routes"
        description="Explore reported accessibility barriers and help make everyday journeys safer for everyone."
        actions={
          <ButtonLink
            href="/dashboard/report?category=footpath"
            leftIcon={<Accessibility className="size-4" aria-hidden="true" />}
          >
            Report an Accessibility Issue
          </ButtonLink>
        }
      />
      <SafeRoutesExperience />
    </div>
  );
}
