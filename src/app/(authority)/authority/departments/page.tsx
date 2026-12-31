import type { Metadata } from "next";
import { Info } from "lucide-react";
import { DemoAuthorityBadge } from "@/components/authority/DemoAuthorityBadge";
import { DepartmentPerformanceSection } from "@/components/authority/DepartmentPerformanceSection";
import { PageHeader } from "@/components/ui/PageHeader";

export const metadata: Metadata = {
  title: "Department Performance",
  description:
    "Demo authority department performance: assigned, in-progress, resolved and pending complaints for each department.",
};

export default function AuthorityDepartmentsPage() {
  return (
    <div className="flex flex-col gap-6 lg:gap-8">
      <PageHeader
        eyebrow="Authority workspace"
        title="Department Performance"
        description="Workload and progress for each department, counted from the complaint dataset and the department assigned to each demo complaint."
        actions={<DemoAuthorityBadge />}
      />
      <p className="flex items-start gap-2.5 rounded-2xl border border-line bg-surface px-4 py-3 text-xs leading-relaxed text-muted">
        <Info className="mt-0.5 size-4 shrink-0 text-brand" aria-hidden="true" />
        <span>
          <span className="font-semibold text-ink/80">
            Demo department data.
          </span>{" "}
          These numbers come from the fictional demo complaints and are not
          real municipal performance records. Assign or reassign a department
          from any complaint&apos;s detail view to see the counts change here.
        </span>
      </p>
      <DepartmentPerformanceSection title="Department workload" showIntro />
    </div>
  );
}
