import type { Metadata } from "next";
import { ArrowLeft } from "lucide-react";
import { AuthorityMapExperience } from "@/components/authority/AuthorityMapExperience";
import { DemoAuthorityBadge } from "@/components/authority/DemoAuthorityBadge";
import { ButtonLink } from "@/components/ui/Button";
import { PageHeader } from "@/components/ui/PageHeader";

export const metadata: Metadata = {
  title: "Authority City Map",
  description:
    "Demo authority map of civic complaints around Jaipur with category markers, severity rings and status dots.",
};

export default function AuthorityMapPage() {
  return (
    <div className="flex flex-col gap-6 lg:gap-8">
      <PageHeader
        eyebrow="Authority workspace"
        title="City Map"
        description="See mapped demo complaints around Jaipur with severity and status indicators. Click a marker or list item to open the complaint details."
        actions={
          <>
            <DemoAuthorityBadge />
            <ButtonLink
              href="/authority/complaints"
              variant="outline"
              leftIcon={<ArrowLeft className="size-4" aria-hidden="true" />}
            >
              Back to Complaints
            </ButtonLink>
          </>
        }
      />
      <AuthorityMapExperience />
    </div>
  );
}
