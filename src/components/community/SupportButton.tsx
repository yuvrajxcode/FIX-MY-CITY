"use client";

import { Check, ThumbsUp } from "lucide-react";
import { useSyncExternalStore } from "react";
import { Button } from "@/components/ui/Button";
import {
  getServerSupportedIds,
  getSupportedIds,
  subscribeSupport,
  toggleSupport,
} from "@/lib/community-store";

/** Current browser support state and total count (demo base + local support). */
export function useSupport(issueId: string, baseSupport: number) {
  const supportedIds = useSyncExternalStore(
    subscribeSupport,
    getSupportedIds,
    getServerSupportedIds
  );
  const supported = supportedIds.includes(issueId);
  return { supported, count: baseSupport + (supported ? 1 : 0) };
}

type SupportButtonProps = {
  issueId: string;
  baseSupport: number;
  size?: "sm" | "md";
  onToggle?: (supported: boolean) => void;
};

/**
 * "Support this Issue" toggle. One support per issue per browser, saved in
 * localStorage. Clicking again removes the support.
 */
export function SupportButton({
  issueId,
  baseSupport,
  size = "sm",
  onToggle,
}: SupportButtonProps) {
  const { supported } = useSupport(issueId, baseSupport);

  const handleClick = () => {
    const next = toggleSupport(issueId);
    onToggle?.(next);
  };

  return (
    <Button
      variant={supported ? "secondary" : "outline"}
      size={size}
      aria-pressed={supported}
      onClick={handleClick}
      leftIcon={
        supported ? (
          <Check className="size-4" strokeWidth={3} aria-hidden="true" />
        ) : (
          <ThumbsUp className="size-4" aria-hidden="true" />
        )
      }
    >
      {supported ? "Supported" : "Support this Issue"}
    </Button>
  );
}
