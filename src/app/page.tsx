import {
  ArrowRight,
  ArrowUpRight,
  BadgeCheck,
  Camera,
  CircleCheck,
  ClipboardList,
  Clock,
  Construction,
  Copy,
  Droplets,
  FilePlus2,
  Gauge,
  Landmark,
  Lightbulb,
  Map as MapIcon,
  MapPin,
  PartyPopper,
  Route,
  ScanSearch,
  Siren,
  ThumbsUp,
  Trash2,
  Users,
  Vote,
  Waves,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { Logo } from "@/components/brand/Logo";
import { CityConnectSection } from "@/components/landing/CityConnectSection";
import { HeroCityScene } from "@/components/landing/HeroCityScene";
import { REPORT_HREF, SiteHeader } from "@/components/landing/SiteHeader";
import { CountUp } from "@/components/motion/CountUp";
import { Reveal } from "@/components/motion/Reveal";
import { Badge } from "@/components/ui/Badge";
import { ButtonLink } from "@/components/ui/Button";

/* ------------------------------ Data ------------------------------ */

const stats = [
  {
    label: "Issues Reported",
    value: 1284,
    icon: ClipboardList,
    tone: "bg-brand-soft text-brand",
    note: "Across every ward",
  },
  {
    label: "Issues Resolved",
    value: 846,
    icon: CircleCheck,
    tone: "bg-success-soft text-success",
    note: "Closed after verification",
  },
  {
    label: "In Progress",
    value: 312,
    icon: Clock,
    tone: "bg-warning-soft text-warning",
    note: "Assigned to a team",
  },
  {
    label: "Active Contributors",
    value: 126,
    icon: Users,
    tone: "bg-accent-soft text-[#4c6b12]",
    note: "Citizens driving change",
  },
];

const steps = [
  {
    number: "01",
    title: "Spot an Issue",
    body: "Find a civic problem in your neighbourhood — a pothole, a dark street, a leaking pipe.",
    icon: MapPin,
  },
  {
    number: "02",
    title: "Report It",
    body: "Upload a photo, add a few details and share its location. It takes less than a minute.",
    icon: FilePlus2,
  },
  {
    number: "03",
    title: "Track the Change",
    body: "Follow every update from submission to resolution until the issue gets fixed.",
    icon: CircleCheck,
  },
];

const issueCategories: {
  title: string;
  description: string;
  icon: LucideIcon;
}[] = [
  {
    title: "Road & Potholes",
    description:
      "Broken roads, potholes, damaged footpaths and worn-out speed breakers.",
    icon: Construction,
  },
  {
    title: "Garbage & Sanitation",
    description:
      "Missed pickups, overflowing bins and unclean public spaces.",
    icon: Trash2,
  },
  {
    title: "Water Leakage",
    description:
      "Leaking pipelines, low pressure and wasted water on the street.",
    icon: Droplets,
  },
  {
    title: "Streetlights",
    description:
      "Dark stretches, faulty poles and lights that stay on all day.",
    icon: Lightbulb,
  },
  {
    title: "Drainage",
    description:
      "Blocked drains, open manholes and waterlogging after rain.",
    icon: Waves,
  },
  {
    title: "Public Infrastructure",
    description:
      "Damaged parks, benches, bus stops and public buildings.",
    icon: Landmark,
  },
];

const impactPoints: {
  title: string;
  body: string;
  icon: LucideIcon;
}[] = [
  {
    title: "Support existing complaints",
    body: "Back a neighbour's report so the issues that matter most rise to the top.",
    icon: ThumbsUp,
  },
  {
    title: "Vote for local priorities",
    body: "Help your ward decide what gets attention first with simple community polls.",
    icon: Vote,
  },
  {
    title: "Help identify urgent problems",
    body: "Flag hazards that need quick action and keep the right people informed.",
    icon: Siren,
  },
  {
    title: "Celebrate verified resolutions",
    body: "Confirm when a fix is complete and share the progress your community made.",
    icon: PartyPopper,
  },
];

const pollOptions = [
  { label: "Streetlight repairs", percent: 74, leading: true },
  { label: "Footpath repair", percent: 18, leading: false },
  { label: "Park benches", percent: 8, leading: false },
];

const smartFeatures: {
  title: string;
  body: string;
  icon: LucideIcon;
}[] = [
  {
    title: "AI Issue Detection",
    body: "A photo of a problem can suggest the right category, so a report takes seconds instead of a long form.",
    icon: ScanSearch,
  },
  {
    title: "Duplicate Complaint Detection",
    body: "Similar reports in the same area can be grouped into one thread, so nothing gets lost or counted twice.",
    icon: Copy,
  },
  {
    title: "Smart Priority Scoring",
    body: "Age, location, category and community support can combine into one clear score for every complaint.",
    icon: Gauge,
  },
  {
    title: "Civic Problem Heatmap",
    body: "Issue density maps show where problems cluster, helping teams plan work across wards.",
    icon: MapIcon,
  },
  {
    title: "Safe & Accessible Routes",
    body: "Route suggestions can avoid reported hazards and highlight accessible paths across the city.",
    icon: Route,
  },
  {
    title: "Before & After Verification",
    body: "Completion photos can be checked and confirmed by citizens before a complaint is closed.",
    icon: Camera,
  },
];

const footerColumns: {
  title: string;
  links: { label: string; href: string }[];
}[] = [
  {
    title: "Platform",
    links: [
      { label: "Home", href: "#top" },
      { label: "Explore Issues", href: "#issues" },
      { label: "How It Works", href: "#how-it-works" },
      { label: "Smart Features", href: "#features" },
      { label: "CityConnect", href: "#cityconnect" },
    ],
  },
  {
    title: "Citizen Resources",
    links: [
      { label: "Report an Issue", href: REPORT_HREF },
      { label: "Explore City Map", href: "#issues" },
      { label: "Community Impact", href: "#impact" },
      { label: "Sign In", href: "#join" },
    ],
  },
  {
    title: "CityConnect",
    links: [
      { label: "Department Directory", href: "#cityconnect" },
      { label: "Emergency Helplines", href: "#cityconnect" },
      { label: "Municipal Services", href: "#cityconnect" },
    ],
  },
  {
    title: "About",
    links: [
      { label: "About FIX MY CITY", href: "#impact" },
      { label: "Contact", href: "#cityconnect" },
      { label: "Back to Top", href: "#top" },
    ],
  },
];

/* ------------------------------ Page ------------------------------ */

export default function LandingPage() {
  return (
    <div id="top" className="relative overflow-x-clip bg-ivory">
      <SiteHeader />

      <main>
        {/* ---------- Hero ---------- */}
        <section className="relative mx-auto max-w-7xl px-5 pb-16 pt-10 sm:px-8 lg:pb-24 lg:pt-16">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-40 -top-28 -z-0 size-[520px] rounded-full bg-accent/30 blur-3xl"
          />
          <div className="relative grid items-center gap-12 lg:grid-cols-[1.02fr_0.98fr] lg:gap-12 xl:gap-16">
            <Reveal>
              <div>
                <span className="inline-flex items-center gap-2 rounded-full border border-brand/10 bg-brand-soft px-3.5 py-1.5 text-xs font-bold text-brand">
                  <span
                    aria-hidden="true"
                    className="size-1.5 rounded-full bg-accent shadow-[0_0_0_3px_rgba(199,243,107,0.4)]"
                  />
                  Civic technology for better neighbourhoods
                </span>

                <h1 className="mt-6 text-[42px] font-extrabold leading-[1.02] tracking-[-0.035em] text-ink sm:text-6xl xl:text-[68px]">
                  See a Problem.
                  <br />
                  <span className="relative inline-block">
                    <span
                      aria-hidden="true"
                      className="absolute inset-x-[-0.08em] bottom-[0.08em] -z-10 h-[0.34em] -rotate-1 rounded-sm bg-accent"
                    />
                    Let&apos;s Fix It
                  </span>
                  <br />
                  Together.
                </h1>

                <p className="mt-6 max-w-xl text-base leading-relaxed text-muted sm:text-lg">
                  Your city deserves better. Report civic issues, bring your
                  community together and track real change — one problem at a
                  time.
                </p>

                <div className="mt-8 flex flex-wrap items-center gap-3">
                  <ButtonLink
                    href={REPORT_HREF}
                    size="lg"
                    leftIcon={
                      <FilePlus2 className="size-4.5" aria-hidden="true" />
                    }
                    rightIcon={
                      <ArrowRight className="size-4.5" aria-hidden="true" />
                    }
                  >
                    Report an Issue
                  </ButtonLink>
                  <ButtonLink
                    href="#issues"
                    variant="outline"
                    size="lg"
                    leftIcon={<MapIcon className="size-4.5" aria-hidden="true" />}
                  >
                    Explore City Map
                  </ButtonLink>
                </div>

                <ul className="mt-9 flex flex-wrap gap-x-6 gap-y-2.5 text-sm font-semibold text-ink/75">
                  {[
                    "No paperwork",
                    "Photo-first reports",
                    "Transparent tracking",
                  ].map((item) => (
                    <li key={item} className="flex items-center gap-2">
                      <span className="flex size-5 items-center justify-center rounded-full bg-brand text-accent">
                        <CircleCheck className="size-3" aria-hidden="true" />
                      </span>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>

            <Reveal delay={0.12}>
              <HeroCityScene />
            </Reveal>
          </div>
        </section>

        {/* ---------- Live city overview ---------- */}
        <section
          id="overview"
          className="scroll-mt-24 border-y border-line bg-surface"
        >
          <div className="mx-auto max-w-7xl px-5 py-14 sm:px-8 lg:py-20">
            <Reveal>
              <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
                <div className="max-w-2xl">
                  <p className="text-xs font-bold uppercase tracking-[0.16em] text-brand/70">
                    Live city overview
                  </p>
                  <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-ink sm:text-4xl">
                    Small steps. Visible progress across the city.
                  </h2>
                </div>
                <Badge variant="neutral" className="w-fit shrink-0">
                  Demonstration figures
                </Badge>
              </div>
            </Reveal>

            <dl className="mt-9 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {stats.map((stat, index) => {
                const Icon = stat.icon;
                return (
                  <Reveal key={stat.label} delay={index * 0.07}>
                    <div className="group flex h-full flex-col rounded-2xl border border-line bg-ivory/60 p-5 transition-all duration-300 hover:-translate-y-0.5 hover:border-line-strong hover:bg-surface hover:shadow-card sm:p-6">
                      <div className="order-1 flex items-center justify-between">
                        <span
                          className={`flex size-10 items-center justify-center rounded-xl ${stat.tone}`}
                        >
                          <Icon className="size-5" aria-hidden="true" />
                        </span>
                        <span
                          aria-hidden="true"
                          className="text-xs font-extrabold tracking-[0.14em] text-ink/20"
                        >
                          0{index + 1}
                        </span>
                      </div>
                      <dt className="order-3 mt-1.5 text-sm font-bold text-ink">
                        {stat.label}
                      </dt>
                      <dd className="order-2 mt-5 text-4xl font-extrabold tracking-tight text-ink">
                        <CountUp value={stat.value} />
                      </dd>
                      <p className="order-4 mt-1 text-xs text-muted">{stat.note}</p>
                    </div>
                  </Reveal>
                );
              })}
            </dl>
          </div>
        </section>

        {/* ---------- How it works ---------- */}
        <section id="how-it-works" className="scroll-mt-24">
          <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:py-24">
            <Reveal>
              <div className="mx-auto max-w-2xl text-center">
                <p className="text-xs font-bold uppercase tracking-[0.16em] text-brand/70">
                  How it works
                </p>
                <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-ink sm:text-4xl lg:text-[44px] lg:leading-[1.1]">
                  Small Actions. Big City Changes.
                </h2>
                <p className="mt-3 text-base leading-relaxed text-muted">
                  Three simple steps stand between a problem you notice and a
                  change your whole neighbourhood can see.
                </p>
              </div>
            </Reveal>

            <ol className="relative mt-12 grid gap-5 md:grid-cols-3">
              {steps.map((step, index) => {
                const Icon = step.icon;
                return (
                  <li key={step.number} className="h-full">
                    <Reveal delay={index * 0.08} className="h-full">
                      <article className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-surface p-6 shadow-card transition-all duration-300 hover:-translate-y-1 hover:border-line-strong hover:shadow-lift sm:p-7">
                        <span
                          aria-hidden="true"
                          className="pointer-events-none absolute -right-3 -top-7 text-[96px] font-extrabold leading-none tracking-tighter text-brand/[0.06] transition-colors duration-300 group-hover:text-brand/[0.1]"
                        >
                          {step.number}
                        </span>

                        <div className="flex items-center gap-3">
                          <span className="flex size-11 items-center justify-center rounded-xl bg-brand text-accent transition-transform duration-300 group-hover:-rotate-6">
                            <Icon className="size-5" aria-hidden="true" />
                          </span>
                          <span className="rounded-full border border-line bg-ivory px-2.5 py-1 text-[11px] font-bold uppercase tracking-[0.12em] text-brand/70">
                            Step {step.number}
                          </span>
                        </div>

                        <h3 className="mt-6 text-xl font-extrabold tracking-tight text-ink">
                          {step.title}
                        </h3>
                        <p className="mt-2.5 text-sm leading-relaxed text-muted">
                          {step.body}
                        </p>
                      </article>
                    </Reveal>
                  </li>
                );
              })}
            </ol>
          </div>
        </section>

        {/* ---------- Explore civic issues ---------- */}
        <section
          id="issues"
          className="scroll-mt-24 border-y border-line bg-surface"
        >
          <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:py-24">
            <Reveal>
              <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
                <div className="max-w-2xl">
                  <p className="text-xs font-bold uppercase tracking-[0.16em] text-brand/70">
                    Explore civic issues
                  </p>
                  <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-ink sm:text-4xl">
                    What needs fixing in your neighbourhood?
                  </h2>
                  <p className="mt-3 text-base leading-relaxed text-muted">
                    Every report starts with a category. Pick the one that fits
                    the problem you see.
                  </p>
                </div>
                <ButtonLink
                  href="#join"
                  variant="outline"
                  className="w-fit shrink-0"
                  rightIcon={<ArrowRight className="size-4" aria-hidden="true" />}
                >
                  Explore All Issues
                </ButtonLink>
              </div>
            </Reveal>

            <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {issueCategories.map((category, index) => {
                const Icon = category.icon;
                return (
                  <li key={category.title} className="h-full">
                    <Reveal delay={index * 0.05} className="h-full">
                      <article className="group flex h-full flex-col rounded-2xl border border-line bg-ivory/60 p-6 transition-all duration-300 hover:-translate-y-1 hover:border-line-strong hover:bg-surface hover:shadow-lift">
                        <div className="flex items-start justify-between gap-3">
                          <span className="flex size-12 items-center justify-center rounded-xl bg-brand-soft text-brand transition-colors duration-300 group-hover:bg-brand group-hover:text-accent">
                            <Icon className="size-[22px]" aria-hidden="true" />
                          </span>
                          <ArrowUpRight
                            className="size-4.5 text-ink/25 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-brand"
                            aria-hidden="true"
                          />
                        </div>
                        <h3 className="mt-5 text-lg font-extrabold tracking-tight text-ink">
                          {category.title}
                        </h3>
                        <p className="mt-2 text-sm leading-relaxed text-muted">
                          {category.description}
                        </p>
                      </article>
                    </Reveal>
                  </li>
                );
              })}
            </ul>
          </div>
        </section>

        {/* ---------- Community impact ---------- */}
        <section id="impact" className="scroll-mt-24">
          <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:py-24">
            <div className="grid items-center gap-12 lg:grid-cols-[1.02fr_0.98fr] lg:gap-16">
              <Reveal>
                <div>
                  <p className="text-xs font-bold uppercase tracking-[0.16em] text-brand/70">
                    Community impact
                  </p>
                  <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-ink sm:text-4xl lg:text-[44px] lg:leading-[1.08]">
                    Your Voice Can Change Your Neighbourhood.
                  </h2>
                  <p className="mt-4 max-w-lg text-base leading-relaxed text-muted">
                    One report starts a conversation. Many voices turn it into
                    action. FIX MY CITY gives every citizen a simple way to
                    take part in the place they call home.
                  </p>

                  <ul className="mt-8 grid gap-4 sm:grid-cols-2">
                    {impactPoints.map((point) => {
                      const Icon = point.icon;
                      return (
                        <li
                          key={point.title}
                          className="flex items-start gap-3.5 rounded-2xl border border-line bg-surface p-4 shadow-card transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lift"
                        >
                          <span className="flex size-9 shrink-0 items-center justify-center rounded-xl bg-brand-soft text-brand">
                            <Icon className="size-4.5" aria-hidden="true" />
                          </span>
                          <div>
                            <h3 className="text-sm font-bold text-ink">
                              {point.title}
                            </h3>
                            <p className="mt-1 text-[13px] leading-relaxed text-muted">
                              {point.body}
                            </p>
                          </div>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              </Reveal>

              {/* Community pulse visual */}
              <Reveal delay={0.12}>
                <div className="relative">
                  <div
                    aria-hidden="true"
                    className="absolute -inset-4 -z-10 rounded-[36px] bg-dotted opacity-70"
                  />
                  <div className="relative rounded-2xl border border-line bg-surface p-5 shadow-lift sm:p-6">
                    <div className="flex items-center justify-between gap-3">
                      <div>
                        <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-muted">
                          Community pulse
                        </p>
                        <h3 className="mt-0.5 text-base font-extrabold tracking-tight text-ink">
                          Ward 12 priority poll
                        </h3>
                      </div>
                      <Badge variant="accent" dot>
                        Poll open
                      </Badge>
                    </div>

                    <ul className="mt-5 flex flex-col gap-4">
                      {pollOptions.map((option) => (
                        <li key={option.label}>
                          <div className="flex items-center justify-between gap-3 text-sm">
                            <span
                              className={
                                option.leading
                                  ? "font-bold text-ink"
                                  : "font-semibold text-ink/75"
                              }
                            >
                              {option.label}
                            </span>
                            <span
                              className={
                                option.leading
                                  ? "font-extrabold text-brand"
                                  : "font-bold text-muted"
                              }
                            >
                              {option.percent}%
                            </span>
                          </div>
                          <div
                            className="mt-2 h-2 overflow-hidden rounded-full bg-brand-soft"
                            role="presentation"
                          >
                            <div
                              className={`h-full rounded-full ${
                                option.leading ? "bg-brand" : "bg-line-strong"
                              }`}
                              style={{ width: `${option.percent}%` }}
                            />
                          </div>
                        </li>
                      ))}
                    </ul>

                    <div className="mt-6 flex items-center justify-between gap-3 border-t border-line pt-5">
                      <div className="flex items-center gap-2.5">
                        <span className="flex size-9 items-center justify-center rounded-full bg-brand text-accent">
                          <Users className="size-4" aria-hidden="true" />
                        </span>
                        <div>
                          <p className="text-sm font-bold text-ink">
                            214 neighbours voted
                          </p>
                          <p className="text-xs text-muted">
                            38 new supporters this week
                          </p>
                        </div>
                      </div>
                      <span className="hidden rounded-lg bg-accent-soft px-2.5 py-1 text-[11px] font-bold text-[#4c6b12] sm:inline-block">
                        +12%
                      </span>
                    </div>
                  </div>

                  {/* Floating verification note */}
                  <div className="absolute -bottom-5 right-3 hidden items-center gap-2.5 rounded-xl border border-line bg-surface px-3.5 py-2.5 shadow-lift sm:flex lg:-right-5">
                    <span className="flex size-8 items-center justify-center rounded-lg bg-success-soft text-success">
                      <BadgeCheck className="size-4.5" aria-hidden="true" />
                    </span>
                    <div>
                      <p className="text-[13px] font-bold leading-tight text-ink">
                        Resolution verified
                      </p>
                      <p className="text-[11px] leading-tight text-muted">
                        Confirmed by 3 citizens
                      </p>
                    </div>
                  </div>
                </div>
              </Reveal>
            </div>
          </div>
        </section>

        {/* ---------- Smart features ---------- */}
        <section
          id="features"
          className="scroll-mt-24 border-y border-line bg-surface"
        >
          <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:py-24">
            <Reveal>
              <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
                <div className="max-w-2xl">
                  <p className="text-xs font-bold uppercase tracking-[0.16em] text-brand/70">
                    Smart features
                  </p>
                  <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-ink sm:text-4xl">
                    Intelligence that makes every report count.
                  </h2>
                  <p className="mt-3 text-base leading-relaxed text-muted">
                    Thoughtful tools that cut the effort of reporting and help
                    city teams act on the right problems first.
                  </p>
                </div>
                <div className="flex max-w-sm shrink-0 items-start gap-3 rounded-2xl border border-line bg-ivory/70 px-4 py-3.5">
                  <Badge variant="neutral" dot className="mt-0.5 shrink-0">
                    Roadmap preview
                  </Badge>
                  <p className="text-xs leading-relaxed text-muted">
                    These capabilities are planned for upcoming releases and
                    are not yet connected to a live AI service.
                  </p>
                </div>
              </div>
            </Reveal>

            <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {smartFeatures.map((feature, index) => {
                const Icon = feature.icon;
                return (
                  <li key={feature.title} className="h-full">
                    <Reveal delay={index * 0.05} className="h-full">
                      <article className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-ivory/60 p-6 transition-all duration-300 hover:-translate-y-1 hover:border-line-strong hover:bg-surface hover:shadow-lift">
                        <div className="flex items-center justify-between gap-3">
                          <span className="flex size-11 items-center justify-center rounded-xl bg-brand text-accent transition-transform duration-300 group-hover:-rotate-6">
                            <Icon className="size-5" aria-hidden="true" />
                          </span>
                          <span className="rounded-full border border-line bg-surface px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.12em] text-muted">
                            Planned
                          </span>
                        </div>
                        <h3 className="mt-5 text-lg font-extrabold tracking-tight text-ink">
                          {feature.title}
                        </h3>
                        <p className="mt-2 text-sm leading-relaxed text-muted">
                          {feature.body}
                        </p>
                      </article>
                    </Reveal>
                  </li>
                );
              })}
            </ul>
          </div>
        </section>

        {/* ---------- CityConnect ---------- */}
        <CityConnectSection />

        {/* ---------- Final CTA ---------- */}
        <section id="join" className="scroll-mt-24 px-5 pb-16 sm:px-8 lg:pb-24">
          <Reveal className="mx-auto max-w-7xl">
            <div className="relative overflow-hidden rounded-3xl bg-brand px-6 py-12 text-center text-white sm:px-10 lg:py-16">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-24 -top-24 size-80 rounded-full bg-accent/20 blur-3xl"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-28 -left-20 size-72 rounded-full bg-accent/10 blur-3xl"
              />

              <div className="relative mx-auto max-w-2xl">
                <span className="mx-auto flex size-12 items-center justify-center rounded-2xl bg-white/10 text-accent">
                  <MapPin className="size-6" aria-hidden="true" />
                </span>
                <h2 className="mt-5 text-3xl font-extrabold leading-[1.08] tracking-tight text-white sm:text-4xl lg:text-[44px]">
                  Your City. Your Voice. Your Responsibility.
                </h2>
                <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-white/70">
                  Be part of the change you want to see around you.
                </p>
                <div className="mt-8 flex justify-center">
                  <ButtonLink
                    href={REPORT_HREF}
                    variant="secondary"
                    size="lg"
                    leftIcon={
                      <FilePlus2 className="size-4.5" aria-hidden="true" />
                    }
                    rightIcon={
                      <ArrowRight className="size-4.5" aria-hidden="true" />
                    }
                  >
                    Report Your First Issue
                  </ButtonLink>
                </div>
              </div>
            </div>
          </Reveal>
        </section>
      </main>

      {/* ---------- Footer ---------- */}
      <footer className="border-t border-line bg-ivory">
        <div className="mx-auto max-w-7xl px-5 py-12 sm:px-8 lg:py-14">
          <div className="grid gap-10 lg:grid-cols-[1.3fr_2fr]">
            <div className="max-w-sm">
              <Logo />
              <p className="mt-3 text-sm font-semibold text-ink/80">
                See a problem. Report it. Track the change.
              </p>
              <p className="mt-2 text-sm leading-relaxed text-muted">
                A civic platform built to make neighbourhoods cleaner, safer
                and more responsive — one report at a time.
              </p>
            </div>

            <nav
              aria-label="Footer"
              className="grid grid-cols-2 gap-8 sm:grid-cols-4"
            >
              {footerColumns.map((column) => (
                <div key={column.title}>
                  <h3 className="text-xs font-bold uppercase tracking-[0.14em] text-brand/70">
                    {column.title}
                  </h3>
                  <ul className="mt-4 flex flex-col gap-2.5">
                    {column.links.map((link) => (
                      <li key={link.label}>
                        <a
                          href={link.href}
                          className="text-sm font-medium text-ink/70 transition-colors hover:text-brand"
                        >
                          {link.label}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </nav>
          </div>
        </div>

        <div className="border-t border-line">
          <div className="mx-auto flex max-w-7xl flex-col gap-2 px-5 py-5 text-xs text-muted sm:flex-row sm:items-center sm:justify-between sm:px-8">
            <p>© 2026 FIX MY CITY. All rights reserved.</p>
            <p>Built for better neighbourhoods.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
