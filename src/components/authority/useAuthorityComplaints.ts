"use client";

import { useMemo, useSyncExternalStore } from "react";
import {
  buildAuthorityComplaints,
  type AuthorityComplaint,
  type AuthorityOverrideMap,
} from "@/lib/authority-data";
import {
  getAuthorityUpdates,
  getServerAuthorityUpdates,
  subscribeAuthorityUpdates,
} from "@/lib/authority-store";
import {
  getComplaints,
  getServerComplaints,
  subscribeComplaints,
} from "@/lib/report-issue";

/**
 * Shared data source for the demo authority pages.
 *
 * Combines the browser's saved complaints (Task 04 store) with the demo
 * dataset, then applies local authority-side updates (status, severity,
 * department) on top. Every authority page reads from this hook, so changes
 * appear consistently everywhere.
 */
export function useAuthorityComplaints(): {
  complaints: AuthorityComplaint[];
  overrides: AuthorityOverrideMap;
} {
  const localRecords = useSyncExternalStore(
    subscribeComplaints,
    getComplaints,
    getServerComplaints
  );
  const overrides = useSyncExternalStore(
    subscribeAuthorityUpdates,
    getAuthorityUpdates,
    getServerAuthorityUpdates
  );

  const complaints = useMemo(
    () => buildAuthorityComplaints(localRecords, overrides),
    [localRecords, overrides]
  );

  return { complaints, overrides };
}
