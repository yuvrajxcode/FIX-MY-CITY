"use client";

import {
  ArrowRight,
  Flame,
  HeartHandshake,
  PhoneCall,
  ShieldAlert,
  Siren,
  Stethoscope,
} from "lucide-react";
import { useState } from "react";
import { Reveal } from "@/components/motion/Reveal";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Modal } from "@/components/ui/Modal";

const emergencyLines = [
  { label: "Police", number: "100", icon: ShieldAlert },
  { label: "Fire & Rescue", number: "101", icon: Flame },
  { label: "Ambulance", number: "108", icon: Stethoscope },
  { label: "Disaster Management", number: "1078", icon: Siren },
  { label: "Women Helpline", number: "1091", icon: HeartHandshake },
];

const departments = [
  { name: "Roads & Public Works", focus: "Potholes, footpaths, road repairs" },
  { name: "Garbage & Sanitation", focus: "Waste collection, bins, cleanliness" },
  { name: "Water Supply", focus: "Leakage, supply, water quality" },
  { name: "Streetlighting", focus: "Dark streets, faulty poles, timers" },
  { name: "Drainage", focus: "Blocked drains, waterlogging" },
  { name: "Public Infrastructure", focus: "Parks, benches, public buildings" },
];

export function CityConnectSection() {
  const [open, setOpen] = useState(false);

  return (
    <section id="cityconnect" className="scroll-mt-24">
      <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:py-24">
        <div className="grid items-center gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-14">
          <Reveal>
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-brand/70">
                CityConnect
              </p>
              <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-ink sm:text-4xl lg:text-[44px] lg:leading-[1.08]">
                Help Is Always Within Reach.
              </h2>
              <p className="mt-4 max-w-lg text-base leading-relaxed text-muted">
                When something needs attention, you should not have to hunt
                for the right desk. CityConnect brings important municipal
                departments and emergency helpline contacts into one
                centralized, easy-to-reach place.
              </p>

              <ul className="mt-6 flex flex-col gap-2.5 text-sm font-semibold text-ink/80">
                {[
                  "Municipal departments with clear areas of responsibility",
                  "Emergency helpline numbers for urgent situations",
                  "One directory for every ward and neighbourhood",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <span
                      aria-hidden="true"
                      className="mt-1.5 size-1.5 shrink-0 rounded-full bg-accent ring-2 ring-brand/10"
                    />
                    {item}
                  </li>
                ))}
              </ul>

              <div className="mt-8">
                <Button
                  size="lg"
                  onClick={() => setOpen(true)}
                  leftIcon={<PhoneCall className="size-4.5" aria-hidden="true" />}
                  rightIcon={<ArrowRight className="size-4.5" aria-hidden="true" />}
                >
                  Explore CityConnect
                </Button>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="relative">
              <div
                aria-hidden="true"
                className="absolute -inset-4 -z-10 rounded-[36px] bg-dotted opacity-70"
              />
              <div className="rounded-2xl border border-line bg-surface p-5 shadow-lift sm:p-6">
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-2.5">
                    <span className="flex size-9 items-center justify-center rounded-xl bg-brand text-accent">
                      <PhoneCall className="size-4.5" aria-hidden="true" />
                    </span>
                    <div>
                      <p className="text-sm font-bold text-ink">CityConnect</p>
                      <p className="text-xs text-muted">
                        Helplines & department desk
                      </p>
                    </div>
                  </div>
                  <Badge variant="accent" dot>
                    Directory preview
                  </Badge>
                </div>

                <ul className="mt-5 flex flex-col gap-2">
                  {departments.slice(0, 4).map((dept) => (
                    <li
                      key={dept.name}
                      className="flex items-center justify-between gap-3 rounded-xl border border-line bg-ivory/60 px-4 py-3"
                    >
                      <div className="min-w-0">
                        <p className="truncate text-sm font-bold text-ink">
                          {dept.name}
                        </p>
                        <p className="mt-0.5 truncate text-xs text-muted">
                          {dept.focus}
                        </p>
                      </div>
                      <span className="hidden shrink-0 rounded-lg bg-brand-soft px-2.5 py-1 text-[11px] font-bold text-brand sm:inline-block">
                        Reach
                      </span>
                    </li>
                  ))}
                </ul>

                <div className="mt-5 flex items-center justify-between gap-3 rounded-xl bg-brand px-4 py-3.5 text-white">
                  <div className="flex items-center gap-2.5">
                    <span className="flex size-8 items-center justify-center rounded-lg bg-accent text-brand">
                      <Siren className="size-4" aria-hidden="true" />
                    </span>
                    <div>
                      <p className="text-xs font-bold text-white">
                        Emergency helplines
                      </p>
                      <p className="text-[11px] text-white/65">
                        Police · Fire · Ambulance
                      </p>
                    </div>
                  </div>
                  <span className="text-sm font-extrabold tracking-tight text-accent">
                    100 · 101 · 108
                  </span>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </div>

      <Modal
        open={open}
        onClose={() => setOpen(false)}
        title="CityConnect directory"
        description="Key municipal departments and emergency helpline numbers, together in one place."
        size="lg"
        footer={
          <Button variant="outline" onClick={() => setOpen(false)}>
            Close
          </Button>
        }
      >
        <div className="flex flex-col gap-6">
          <div>
            <h3 className="text-xs font-bold uppercase tracking-[0.14em] text-brand/70">
              Emergency helplines
            </h3>
            <ul className="mt-3 grid gap-2 sm:grid-cols-2">
              {emergencyLines.map((line) => {
                const Icon = line.icon;
                return (
                  <li
                    key={line.label}
                    className="flex items-center justify-between gap-3 rounded-xl border border-line bg-ivory/60 px-4 py-3"
                  >
                    <span className="flex items-center gap-2.5 text-sm font-semibold text-ink">
                      <Icon
                        className="size-4 shrink-0 text-brand"
                        aria-hidden="true"
                      />
                      {line.label}
                    </span>
                    <span className="text-sm font-extrabold tracking-tight text-brand">
                      {line.number}
                    </span>
                  </li>
                );
              })}
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-bold uppercase tracking-[0.14em] text-brand/70">
              Municipal departments
            </h3>
            <ul className="mt-3 grid gap-2 sm:grid-cols-2">
              {departments.map((dept) => (
                <li
                  key={dept.name}
                  className="rounded-xl border border-line bg-surface px-4 py-3"
                >
                  <p className="text-sm font-bold text-ink">{dept.name}</p>
                  <p className="mt-0.5 text-xs leading-relaxed text-muted">
                    {dept.focus}
                  </p>
                </li>
              ))}
            </ul>
          </div>

          <p className="text-xs leading-relaxed text-muted">
            This is a sample directory preview. Full CityConnect features will
            arrive with the workspace module.
          </p>
        </div>
      </Modal>
    </section>
  );
}
