import type { Metadata } from "next";
import { FilePlus2, MapPin } from "lucide-react";
import { CityMapExperience } from "@/components/map/CityMapExperience";
import { ButtonLink } from "@/components/ui/Button";
import { PageHeader } from "@/components/ui/PageHeader";

export const metadata: Metadata = {
  title: "Explore City Map",
  description:
    "Explore an interactive demo map of civic issues around Jaipur and see where your community needs attention.",
};

export default function CityMapPage() {
  return (
    <div className="flex flex-col gap-6 lg:gap-8">
      <PageHeader
        eyebrow="Citizen workspace"
        title="Explore Your City"
        description="Discover reported civic issues around your neighbourhood and see where your community needs attention."
        actions={
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex h-11 items-center gap-1.5 rounded-xl border border-line bg-surface px-3.5 text-xs font-semibold text-ink/75">
              <MapPin className="size-4 text-brand" aria-hidden="true" />
              Jaipur, Rajasthan
            </span>
            <ButtonLink
              href="/dashboard/report"
              leftIcon={<FilePlus2 className="size-4" aria-hidden="true" />}
            >
              Report an Issue
            </ButtonLink>
          </div>
        }
      />
      <CityMapExperience />
    </div>
  );
}
