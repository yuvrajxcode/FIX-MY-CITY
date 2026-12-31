"use client";

import { AppShell } from "@/components/layout/AppShell";
import { authorityBasePath, authorityNav } from "@/config/navigation";

export default function AuthorityLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <AppShell
      nav={authorityNav}
      basePath={authorityBasePath}
      workspace="authority"
    >
      {children}
    </AppShell>
  );
}
