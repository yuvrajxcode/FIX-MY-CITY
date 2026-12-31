import { Badge } from "@/components/ui/Badge";
import { getMapStatus, type MapStatusId } from "@/lib/city-map-data";
import { ISSUE_SEVERITIES, type SeverityId } from "@/lib/report-issue";

/** Status badge for the map status list (Reported / Assigned / In Progress / Resolved). */
export function MapStatusBadge({
  status,
  className,
}: {
  status: MapStatusId;
  className?: string;
}) {
  const meta = getMapStatus(status);
  return (
    <Badge variant={meta.variant} dot className={className}>
      {meta.label}
    </Badge>
  );
}

/** Severity badge shared with the report form's severity colours. */
export function SeverityBadge({
  severity,
  className,
}: {
  severity: SeverityId;
  className?: string;
}) {
  const meta =
    ISSUE_SEVERITIES.find((item) => item.id === severity) ??
    ISSUE_SEVERITIES[1];
  return (
    <Badge variant={meta.badge} dot className={className}>
      {meta.label}
    </Badge>
  );
}
