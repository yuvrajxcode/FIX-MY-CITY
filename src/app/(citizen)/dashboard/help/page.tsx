import type { Metadata } from "next";
import { LifeBuoy } from "lucide-react";
import { ModulePlaceholder } from "@/components/dashboard/ModulePlaceholder";

export const metadata: Metadata = { title: "Help & Support" };

export default function HelpPage() {
  return (
    <ModulePlaceholder
      title="Help & Support"
      description="Answers to common questions about reporting and tracking."
      icon={LifeBuoy}
      planned="Help articles, reporting guides and support contact options arrive in the next build phase."
    />
  );
}
