import type { Metadata } from "next";
import { ReportIssueWizard } from "@/components/report/ReportIssueWizard";
import { PageHeader } from "@/components/ui/PageHeader";

export const metadata: Metadata = {
  title: "Report a Civic Issue",
  description:
    "Register a civic complaint with photos, location details and severity. A demo flow that saves the complaint in your browser.",
};

export default function ReportIssuePage() {
  return (
    <div className="flex flex-col gap-6 lg:gap-8">
      <PageHeader
        eyebrow="Citizen workspace"
        title="Report a Civic Issue"
        description="Help make your neighbourhood better. Share the details of the issue and we'll help you track its progress."
      />
      <ReportIssueWizard />
    </div>
  );
}
