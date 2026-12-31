import type { Metadata } from "next";
import { Map } from "lucide-react";
import { AuthorityComplaints } from "@/components/authority/AuthorityComplaints";
import { DemoAuthorityBadge } from "@/components/authority/DemoAuthorityBadge";
import { ButtonLink } from "@/components/ui/Button";
import { PageHeader } from "@/components/ui/PageHeader";

export const metadata: Metadata = {
  title: "Complaint Management",
  description:
    "Demo authority complaint management: search, filter, assign and update the status and severity of civic complaints.",
};

export default function AuthorityComplaintsPage() {
  return (
    <div className="flex flex-col gap-6 lg:gap-8">
      <PageHeader
        eyebrow="Authority workspace"
        title="Complaint Management"
        description="Review, search and update demo complaints. Every status, severity and department change is saved in this browser only."
        actions={
          <>
            <DemoAuthorityBadge />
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
      <AuthorityComplaints />
    </div>
  );
}
