"use client";

import { AppShell } from "@/components/layout/AppShell";
import {
  citizenBasePath,
  citizenNav,
  citizenUtilityNav,
} from "@/config/navigation";

export default function CitizenLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <AppShell
      nav={citizenNav}
      basePath={citizenBasePath}
      workspace="citizen"
      utilityNav={citizenUtilityNav}
      sidebarTone="forest"
    >
      {children}
    </AppShell>
  );
}
