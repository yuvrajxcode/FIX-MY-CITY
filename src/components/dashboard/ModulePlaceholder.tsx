import { ArrowLeft, type LucideIcon } from "lucide-react";
import { ButtonLink } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { PageHeader } from "@/components/ui/PageHeader";

type ModulePlaceholderProps = {
  title: string;
  description: string;
  icon: LucideIcon;
  /** Short note about what this module will include. */
  planned?: string;
};

/**
 * Honest placeholder for dashboard modules that are planned for a
 * later build stage. Navigation stays functional and nothing looks broken.
 */
export function ModulePlaceholder({
  title,
  description,
  icon: Icon,
  planned,
}: ModulePlaceholderProps) {
  return (
    <div className="flex flex-col gap-6">
      <PageHeader eyebrow="Citizen workspace" title={title} description={description} />

      <Card className="flex flex-col items-center px-6 py-12 text-center sm:px-10 sm:py-16">
        <span className="flex size-14 items-center justify-center rounded-2xl bg-brand text-accent">
          <Icon className="size-6" aria-hidden="true" />
        </span>
        <span className="mt-5 rounded-full border border-line bg-ivory px-3 py-1 text-[11px] font-bold uppercase tracking-[0.12em] text-muted">
          In development
        </span>
        <h2 className="mt-3 max-w-md text-xl font-extrabold tracking-tight text-ink sm:text-2xl">
          This module is coming next.
        </h2>
        <p className="mt-2 max-w-md text-sm leading-relaxed text-muted">
          {planned ??
            `The ${title} module is part of the next build phase. The dashboard navigation is ready, so this route is reserved and nothing here is broken.`}
        </p>
        <div className="mt-6">
          <ButtonLink
            href="/dashboard"
            variant="outline"
            leftIcon={<ArrowLeft className="size-4" aria-hidden="true" />}
          >
            Back to Overview
          </ButtonLink>
        </div>
      </Card>
    </div>
  );
}
