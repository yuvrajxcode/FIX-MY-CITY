import { ArrowRight, FilePlus2, Map as MapIcon, TrendingUp } from "lucide-react";
import { ButtonLink } from "@/components/ui/Button";

const wardProgress = [
  { label: "Roads", percent: 68, tone: "bg-accent" },
  { label: "Sanitation", percent: 82, tone: "bg-white" },
  { label: "Streetlights", percent: 54, tone: "bg-accent/70" },
];

export function DashboardHero() {
  return (
    <section className="relative overflow-hidden rounded-3xl bg-brand px-6 py-8 text-white sm:px-8 sm:py-10 lg:px-10">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 -top-28 size-80 rounded-full bg-accent/15 blur-3xl"
      />
      <div className="relative grid items-center gap-8 lg:grid-cols-[1.15fr_0.85fr] lg:gap-12">
        <div>
          <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-accent">
            Your civic space
          </p>
          <h2 className="mt-2 max-w-xl text-2xl font-extrabold leading-[1.1] tracking-tight text-white sm:text-[32px] lg:text-[36px]">
            Let&apos;s Make Your Neighbourhood Better.
          </h2>
          <p className="mt-3 max-w-xl text-sm leading-relaxed text-white/70 sm:text-[15px]">
            Every reported issue brings us one step closer to a cleaner, safer
            and better-connected city.
          </p>

          <div className="mt-6 flex flex-wrap items-center gap-3">
            <ButtonLink
              href="/dashboard/report"
              variant="secondary"
              leftIcon={<FilePlus2 className="size-4" aria-hidden="true" />}
              rightIcon={<ArrowRight className="size-4" aria-hidden="true" />}
            >
              Report an Issue
            </ButtonLink>
            <ButtonLink
              href="/dashboard/map"
              variant="outline"
              leftIcon={<MapIcon className="size-4" aria-hidden="true" />}
              className="border-white/15 bg-white/[0.06] text-white hover:border-white/30 hover:bg-white/10 hover:text-white"
            >
              Explore City Map
            </ButtonLink>
          </div>
        </div>

        {/* Neighbourhood progress visual */}
        <div className="relative">
          <div
            aria-hidden="true"
            className="absolute -inset-4 -z-10 rounded-[28px] bg-white/[0.04]"
          />
          <div className="rounded-2xl border border-white/10 bg-white/[0.07] p-5 backdrop-blur-sm">
            <div className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-2.5">
                <span className="flex size-9 items-center justify-center rounded-xl bg-accent text-brand">
                  <TrendingUp className="size-4.5" aria-hidden="true" />
                </span>
                <div>
                  <p className="text-sm font-bold text-white">Ward 12 progress</p>
                  <p className="text-[11px] text-white/55">
                    Vaishali Nagar, Jaipur
                  </p>
                </div>
              </div>
              <span className="rounded-full border border-white/15 bg-white/10 px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.1em] text-white/75">
                Demo view
              </span>
            </div>

            <ul className="mt-5 flex flex-col gap-3.5">
              {wardProgress.map((item) => (
                <li key={item.label}>
                  <div className="flex items-center justify-between text-xs font-semibold">
                    <span className="text-white/80">{item.label}</span>
                    <span className="text-white/65">{item.percent}%</span>
                  </div>
                  <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-white/10">
                    <div
                      className={`h-full rounded-full ${item.tone}`}
                      style={{ width: `${item.percent}%` }}
                    />
                  </div>
                </li>
              ))}
            </ul>

            <p className="mt-4 border-t border-white/10 pt-3 text-[11px] leading-relaxed text-white/50">
              Illustrative neighbourhood progress for the demo. Not live
              municipal data.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
