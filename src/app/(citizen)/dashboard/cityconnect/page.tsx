import type { Metadata } from "next";
import { Siren } from "lucide-react";
import { CityConnectExperience } from "@/components/cityconnect/CityConnectExperience";
import { ButtonLink } from "@/components/ui/Button";
import { PageHeader } from "@/components/ui/PageHeader";

export const metadata: Metadata = {
  title: "CityConnect",
  description:
    "Connect with the right civic department and access important city helplines when you need them.",
};

export default function CityConnectPage() {
  return (
    <div className="flex flex-col gap-6 lg:gap-8">
      <PageHeader
        eyebrow="Citizen workspace"
        title="CityConnect"
        description="Connect with the right civic department and access important city helplines when you need them."
        actions={
          <ButtonLink
            href="tel:112"
            variant="secondary"
            aria-label="Emergency: call 112"
            leftIcon={<Siren className="size-4" aria-hidden="true" />}
          >
            Emergency: 112
          </ButtonLink>
        }
      />
      <CityConnectExperience />
    </div>
  );
}
