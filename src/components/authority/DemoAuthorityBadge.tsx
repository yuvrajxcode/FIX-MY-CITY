import { ShieldCheck } from "lucide-react";

/** Clear indicator that the authority workspace is a demonstration only. */
export function DemoAuthorityBadge() {
  return (
    <span className="inline-flex h-11 items-center gap-1.5 rounded-xl border border-[#c7f36b] bg-accent-soft px-3.5 text-xs font-bold text-[#4c6b12]">
      <ShieldCheck className="size-4" aria-hidden="true" />
      Demo Authority Workspace
    </span>
  );
}
