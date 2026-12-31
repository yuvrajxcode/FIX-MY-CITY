import type { Metadata } from "next";
import { Settings } from "lucide-react";
import { ModulePlaceholder } from "@/components/dashboard/ModulePlaceholder";

export const metadata: Metadata = { title: "Settings" };

export default function SettingsPage() {
  return (
    <ModulePlaceholder
      title="Settings"
      description="Manage your dashboard preferences and alerts."
      icon={Settings}
      planned="Notification controls, language options and account preferences arrive in the next build phase."
    />
  );
}
