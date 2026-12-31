import type { Metadata } from "next";
import { Inbox, Map } from "lucide-react";
import { AuthorityOverview } from "@/components/authority/AuthorityOverview";
import { DemoAuthorityBadge } from "@/components/authority/DemoAuthorityBadge";
import { ButtonLink } from "@/components/ui/Button";
import { PageHeader } from "@/components/ui/PageHeader";

export const metadata: Metadata = {
  title: "Authority Dashboard",
  description:
    "Demo authority workspace to monitor civic complaints, coordinate departments and track neighbourhood improvements.",
};

export default function AuthorityPage() {
  return (
    <div className="flex flex-col gap-6 lg:gap-8">
      <PageHeader
        eyebrow="Authority workspace"
        title="Authority Dashboard"
        description="Monitor civic complaints, coordinate departments and track neighbourhood improvements."
        actions={
          <>
            <DemoAuthorityBadge />
            <ButtonLink
              href="/authority/complaints"
              leftIcon={<Inbox className="size-4" aria-hidden="true" />}
            >
              Open Complaints
            </ButtonLink>
            <ButtonLink
              href="/authority/map"
              variant="outline"
              leftIcon={<Map className="size-4" aria-hidden="true" />}
            >
              City Map
            </ButtonLink>
          </>
        }
      />
      <AuthorityOverview />
    </div>
  );
}
