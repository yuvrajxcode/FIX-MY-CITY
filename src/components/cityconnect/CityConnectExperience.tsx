"use client";

import {
  Building2,
  Check,
  ChevronRight,
  FilePlus2,
  Info,
  MapPin,
  PhoneCall,
  RotateCcw,
  Search,
  ShieldCheck,
} from "lucide-react";
import { useMemo, useState } from "react";
import { Badge } from "@/components/ui/Badge";
import { Button, ButtonLink } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { FilterChip } from "@/components/ui/FilterChip";
import { Input } from "@/components/ui/FormField";
import { Modal } from "@/components/ui/Modal";
import {
  categoryLabel,
  CITY_AREAS,
  DEPARTMENTS,
  getAreaProfile,
  getDepartment,
  HELPLINE_LAST_VERIFIED,
  HELPLINES,
  type CityArea,
  type DepartmentId,
} from "@/lib/cityconnect-data";
import { ISSUE_CATEGORIES } from "@/lib/report-issue";

type CategoryFilter = "all" | DepartmentId;

export function CityConnectExperience() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<CategoryFilter>("all");
  const [area, setArea] = useState<CityArea | null>(null);
  const [deptId, setDeptId] = useState<DepartmentId | null>(null);

  const needle = query.trim().toLowerCase();
  const filtersActive = needle !== "" || category !== "all";

  const helplines = useMemo(() => {
    if (!needle) return HELPLINES;
    return HELPLINES.filter((item) =>
      [item.service, item.number, item.description, item.note, item.source]
        .join(" ")
        .toLowerCase()
        .includes(needle)
    );
  }, [needle]);

  const departments = useMemo(() => {
    return DEPARTMENTS.filter((item) => {
      if (category !== "all" && item.id !== category) return false;
      if (!needle) return true;
      return [
        item.name,
        item.responsibility,
        ...item.handles,
        ...item.categories.map(categoryLabel),
      ]
        .join(" ")
        .toLowerCase()
        .includes(needle);
    });
  }, [needle, category]);

  const noResults = helplines.length === 0 && departments.length === 0;
  const selectedDept = getDepartment(deptId);
  const SelectedDeptIcon = selectedDept?.icon ?? Building2;
  const areaProfile = area ? getAreaProfile(area) : null;

  const resetFilters = () => {
    setQuery("");
    setCategory("all");
  };

  return (
    <div className="flex flex-col gap-6 lg:gap-8">
      {/* Intro */}
      <Card className="overflow-hidden">
        <div className="flex flex-col gap-5 p-5 sm:p-6 xl:flex-row xl:items-center xl:justify-between xl:gap-8">
          <div className="max-w-2xl">
            <div className="flex flex-wrap items-center gap-2">
              <Badge variant="accent" className="gap-1.5">
                <ShieldCheck className="size-3.5" aria-hidden="true" />
                Verified public helplines
              </Badge>
              <Badge variant="neutral">Demo department directory</Badge>
            </div>
            <h2 className="mt-3 text-base font-extrabold tracking-tight text-ink sm:text-lg">
              Find the right civic service, faster
            </h2>
            <p className="mt-1.5 text-sm leading-relaxed text-muted">
              CityConnect helps citizens find relevant municipal departments and
              official public service contacts when they need them. Emergency
              and public helpline numbers are checked against Government of
              India sources. The department directory and area profiles are
              demo information, not official municipal listings.
            </p>
          </div>
          <ul className="flex shrink-0 flex-col gap-3 xl:w-[380px]">
            <li className="flex items-start gap-3 rounded-xl border border-line bg-ivory/60 p-3.5">
              <span className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-accent-soft text-[#4c6b12]">
                <ShieldCheck className="size-4" aria-hidden="true" />
              </span>
              <span>
                <span className="block text-[13px] font-bold text-ink">
                  Verified official numbers
                </span>
                <span className="mt-0.5 block text-[11px] leading-relaxed text-muted">
                  Checked sources and a last-verified date are shown on every
                  helpline.
                </span>
              </span>
            </li>
            <li className="flex items-start gap-3 rounded-xl border border-line bg-ivory/60 p-3.5">
              <span className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-brand-soft text-brand">
                <Building2 className="size-4" aria-hidden="true" />
              </span>
              <span>
                <span className="block text-[13px] font-bold text-ink">
                  Demo departments and areas
                </span>
                <span className="mt-0.5 block text-[11px] leading-relaxed text-muted">
                  Responsibilities and area profiles are illustrative. No
                  departmental contact details are verified.
                </span>
              </span>
            </li>
          </ul>
        </div>
      </Card>

      {/* Search */}
      <Card className="p-4 sm:p-5">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="relative w-full sm:max-w-md">
            <label htmlFor="cityconnect-search" className="sr-only">
              Search helplines and departments by name or service category
            </label>
            <Search
              className="pointer-events-none absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-muted"
              aria-hidden="true"
            />
            <Input
              id="cityconnect-search"
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search helplines, departments or services"
              className="pl-10"
              autoComplete="off"
            />
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <Badge variant="neutral" className="w-fit shrink-0">
              {helplines.length} of {HELPLINES.length} helplines
            </Badge>
            <Badge variant="neutral" className="w-fit shrink-0">
              {departments.length} of {DEPARTMENTS.length} departments
            </Badge>
            {filtersActive && (
              <Button
                variant="ghost"
                size="sm"
                onClick={resetFilters}
                leftIcon={<RotateCcw className="size-3.5" aria-hidden="true" />}
              >
                Reset
              </Button>
            )}
          </div>
        </div>
      </Card>

      {noResults ? (
        <Card className="flex flex-col items-center px-6 py-12 text-center">
          <span className="flex size-12 items-center justify-center rounded-2xl bg-ivory text-muted">
            <Search className="size-5" aria-hidden="true" />
          </span>
          <h2 className="mt-3 text-base font-extrabold tracking-tight text-ink">
            No helplines or departments match your search
          </h2>
          <p className="mt-1 max-w-sm text-sm leading-relaxed text-muted">
            Try a service such as ambulance, water, streetlights or footpath,
            or clear the search to see the full directory.
          </p>
          <Button
            variant="outline"
            size="sm"
            className="mt-4"
            onClick={resetFilters}
            leftIcon={<RotateCcw className="size-3.5" aria-hidden="true" />}
          >
            Clear Search
          </Button>
        </Card>
      ) : (
        <>
          {/* Helplines */}
          <section aria-labelledby="helplines-heading">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2
                  id="helplines-heading"
                  className="text-base font-extrabold tracking-tight text-ink sm:text-lg"
                >
                  Emergency &amp; important helplines
                </h2>
                <p className="mt-1 text-sm text-muted">
                  All-India public service numbers. &ldquo;Call Now&rdquo; opens
                  your phone dialler and does not use the internet.
                </p>
              </div>
              <Badge variant="accent" className="gap-1.5">
                <ShieldCheck className="size-3.5" aria-hidden="true" />
                Verified {HELPLINE_LAST_VERIFIED}
              </Badge>
            </div>

            {helplines.length === 0 ? (
              <Card className="mt-4 px-5 py-6 text-center text-sm text-muted">
                No helplines match your search. Try a service such as ambulance,
                fire, police, women or child.
              </Card>
            ) : (
              <ul className="mt-4 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
                {helplines.map((item) => {
                  const Icon = item.icon;
                  return (
                    <li key={item.id} className="h-full">
                      <Card className="flex h-full flex-col p-5 transition-all duration-300 hover:-translate-y-0.5 hover:border-line-strong hover:shadow-lift">
                        <div className="flex items-start gap-3.5">
                          <span
                            className={`flex size-11 shrink-0 items-center justify-center rounded-xl ${item.tone}`}
                          >
                            <Icon className="size-5" aria-hidden="true" />
                          </span>
                          <div className="min-w-0">
                            <h3 className="text-sm font-bold text-ink">
                              {item.service}
                            </h3>
                            <p className="mt-0.5 text-[32px] font-extrabold leading-none tracking-tight text-ink">
                              {item.number}
                            </p>
                          </div>
                        </div>

                        <p className="mt-3.5 text-sm leading-relaxed text-ink/80">
                          {item.description}
                        </p>

                        <p className="mt-3 flex items-start gap-2 text-[11px] leading-relaxed text-muted">
                          <Info
                            className="mt-0.5 size-3.5 shrink-0 text-brand"
                            aria-hidden="true"
                          />
                          <span>{item.note}</span>
                        </p>

                        <p className="mt-3 text-[11px] leading-relaxed text-muted">
                          Source: {item.source}
                          <span className="mx-1.5" aria-hidden="true">
                            ·
                          </span>
                          Last verified {HELPLINE_LAST_VERIFIED}
                        </p>

                        <div className="mt-4 border-t border-line pt-4">
                          <ButtonLink
                            href={`tel:${item.number}`}
                            variant="secondary"
                            className="w-full"
                            aria-label={`Call Now: ${item.service} at ${item.number}`}
                            leftIcon={
                              <PhoneCall
                                className="size-4"
                                aria-hidden="true"
                              />
                            }
                          >
                            Call Now
                          </ButtonLink>
                        </div>
                      </Card>
                    </li>
                  );
                })}
              </ul>
            )}
          </section>

          {/* Departments */}
          <section aria-labelledby="departments-heading">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2
                  id="departments-heading"
                  className="text-base font-extrabold tracking-tight text-ink sm:text-lg"
                >
                  Municipal departments
                </h2>
                <p className="mt-1 text-sm text-muted">
                  Demo directory: responsibilities and complaint categories are
                  illustrative. No official contact has been verified, so
                  contact details are shown as not available.
                </p>
              </div>
              <Badge variant="neutral">Demo directory</Badge>
            </div>

            <div
              role="group"
              aria-label="Filter departments by service category"
              className="mt-4 flex flex-wrap items-center gap-2"
            >
              <FilterChip
                active={category === "all"}
                onClick={() => setCategory("all")}
              >
                All Services
              </FilterChip>
              {DEPARTMENTS.map((item) => {
                const Icon =
                  ISSUE_CATEGORIES.find((entry) => entry.id === item.id)
                    ?.icon ?? Building2;
                return (
                  <FilterChip
                    key={item.id}
                    active={category === item.id}
                    onClick={() => setCategory(item.id)}
                    icon={<Icon className="size-3.5" aria-hidden="true" />}
                  >
                    {item.name}
                  </FilterChip>
                );
              })}
            </div>

            {departments.length === 0 ? (
              <Card className="mt-4 flex flex-col items-center px-6 py-8 text-center">
                <p className="text-sm font-bold text-ink">
                  No departments match these filters
                </p>
                <p className="mt-1 max-w-sm text-xs leading-relaxed text-muted">
                  Clear the search or choose &ldquo;All Services&rdquo; to see
                  every department in the demo directory.
                </p>
                <Button
                  variant="outline"
                  size="sm"
                  className="mt-4"
                  onClick={resetFilters}
                  leftIcon={
                    <RotateCcw className="size-3.5" aria-hidden="true" />
                  }
                >
                  Reset Filters
                </Button>
              </Card>
            ) : (
              <ul className="mt-4 grid gap-4 lg:grid-cols-2 xl:grid-cols-3">
                {departments.map((item) => {
                  const Icon = item.icon;
                  return (
                    <li key={item.id} className="h-full">
                      <Card className="flex h-full flex-col p-5 transition-all duration-300 hover:-translate-y-0.5 hover:border-line-strong hover:shadow-lift">
                        <div className="flex items-start gap-3.5">
                          <span
                            className="flex size-11 shrink-0 items-center justify-center rounded-xl"
                            style={{
                              backgroundColor: `${item.color}1a`,
                              color: item.color,
                            }}
                          >
                            <Icon className="size-5" aria-hidden="true" />
                          </span>
                          <div className="min-w-0">
                            <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-brand/70">
                              Demo department
                            </p>
                            <h3 className="mt-0.5 text-base font-bold leading-snug text-ink">
                              {item.name}
                            </h3>
                          </div>
                        </div>

                        <p className="mt-3 text-sm leading-relaxed text-ink/75">
                          {item.responsibility}
                        </p>

                        <div className="mt-3.5">
                          <p className="text-[11px] font-semibold text-muted">
                            Related complaint categories
                          </p>
                          <div className="mt-1.5 flex flex-wrap gap-1.5">
                            {item.categories.map((catId) => (
                              <Badge
                                key={catId}
                                variant="neutral"
                                className="px-2 py-0.5 text-[11px]"
                              >
                                {categoryLabel(catId)}
                              </Badge>
                            ))}
                          </div>
                        </div>

                        <p className="mt-4 flex items-start gap-2 rounded-xl border border-line bg-ivory/60 px-3 py-2.5 text-[11px] leading-relaxed text-muted">
                          <Info
                            className="mt-0.5 size-3.5 shrink-0 text-muted"
                            aria-hidden="true"
                          />
                          <span>
                            {item.contact
                              ? [item.contact.phone, item.contact.email]
                                  .filter(Boolean)
                                  .join(" · ")
                              : "Contact information not available"}
                          </span>
                        </p>

                        <div className="mt-auto pt-4">
                          <Button
                            variant="outline"
                            size="sm"
                            className="w-full"
                            onClick={() => setDeptId(item.id)}
                            aria-label={`View Details: ${item.name}`}
                            rightIcon={
                              <ChevronRight
                                className="size-3.5"
                                aria-hidden="true"
                              />
                            }
                          >
                            View Details
                          </Button>
                        </div>
                      </Card>
                    </li>
                  );
                })}
              </ul>
            )}
          </section>
        </>
      )}

      {/* Area directory */}
      <section aria-labelledby="areas-heading">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2
              id="areas-heading"
              className="text-base font-extrabold tracking-tight text-ink sm:text-lg"
            >
              Jaipur area directory
            </h2>
            <p className="mt-1 text-sm text-muted">
              Select an area to see a demo profile built from the fictional
              issues on the city map.
            </p>
          </div>
          <Badge variant="neutral">Demo area profiles</Badge>
        </div>

        <Card className="mt-4 p-4 sm:p-5">
          <div
            role="group"
            aria-label="Select a Jaipur area"
            className="flex flex-wrap gap-2"
          >
            {CITY_AREAS.map((name) => (
              <FilterChip
                key={name}
                active={area === name}
                onClick={() => setArea(name)}
                icon={<MapPin className="size-3.5" aria-hidden="true" />}
              >
                {name}
              </FilterChip>
            ))}
          </div>

          {!areaProfile ? (
            <div className="mt-4 flex items-start gap-3 rounded-2xl border border-dashed border-line-strong bg-ivory/40 p-4 sm:p-5">
              <span className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-brand-soft text-brand">
                <MapPin className="size-4" aria-hidden="true" />
              </span>
              <p className="text-sm leading-relaxed text-muted">
                <span className="font-semibold text-ink">
                  Choose an area above.
                </span>{" "}
                You will see how many fictional demo issues are placed there,
                which categories they cover, and the departments that handle
                them.
              </p>
            </div>
          ) : (
            <div className="mt-4 flex flex-col gap-5 rounded-2xl border border-line bg-ivory/50 p-4 sm:p-5">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <h3 className="text-lg font-extrabold tracking-tight text-ink">
                    {areaProfile.name}
                  </h3>
                  <p className="mt-1 text-sm text-muted">
                    {areaProfile.demoIssueCount}{" "}
                    {areaProfile.demoIssueCount === 1
                      ? "issue sits"
                      : "issues sit"}{" "}
                    in this area on the fictional demo map.
                  </p>
                </div>
                <Badge variant="accent">Demo data</Badge>
              </div>

              <dl className="grid grid-cols-3 gap-3">
                {[
                  { label: "Reported", value: areaProfile.reported },
                  { label: "Active", value: areaProfile.active },
                  { label: "Resolved", value: areaProfile.resolved },
                ].map((stat) => (
                  <div
                    key={stat.label}
                    className="rounded-xl border border-line bg-surface px-3 py-2.5"
                  >
                    <dt className="text-[11px] font-semibold text-muted">
                      {stat.label}
                    </dt>
                    <dd className="mt-0.5 text-xl font-extrabold text-ink">
                      {stat.value}
                    </dd>
                  </div>
                ))}
              </dl>

              <div>
                <h4 className="text-[11px] font-bold uppercase tracking-[0.14em] text-brand/70">
                  Categories in this area
                </h4>
                <div className="mt-2 flex flex-wrap gap-1.5">
                  {areaProfile.categories.map((item) => (
                    <Badge
                      key={item.id}
                      variant="neutral"
                      className="px-2.5 py-1 text-[11px]"
                    >
                      {item.label}
                      <span className="font-mono text-muted">
                        {" "}
                        · {item.count}
                      </span>
                    </Badge>
                  ))}
                </div>
              </div>

              <div>
                <h4 className="text-[11px] font-bold uppercase tracking-[0.14em] text-brand/70">
                  Departments that handle these categories
                </h4>
                <ul className="mt-2.5 flex flex-col gap-2">
                  {areaProfile.departmentIds.map((id) => {
                    const dept = getDepartment(id);
                    if (!dept) return null;
                    const Icon = dept.icon;
                    return (
                      <li
                        key={id}
                        className="flex flex-wrap items-center justify-between gap-2.5 rounded-xl border border-line bg-surface px-3 py-2.5"
                      >
                        <span className="flex min-w-0 items-center gap-2.5">
                          <span
                            className="flex size-8 shrink-0 items-center justify-center rounded-lg"
                            style={{
                              backgroundColor: `${dept.color}1a`,
                              color: dept.color,
                            }}
                          >
                            <Icon className="size-4" aria-hidden="true" />
                          </span>
                          <span className="text-sm font-bold text-ink">
                            {dept.name}
                          </span>
                        </span>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => setDeptId(dept.id)}
                          aria-label={`View Details: ${dept.name}`}
                          rightIcon={
                            <ChevronRight
                              className="size-3.5"
                              aria-hidden="true"
                            />
                          }
                        >
                          View Details
                        </Button>
                      </li>
                    );
                  })}
                </ul>
              </div>

              <p className="flex items-start gap-2 text-[11px] leading-relaxed text-muted">
                <Info
                  className="mt-0.5 size-3.5 shrink-0 text-brand"
                  aria-hidden="true"
                />
                <span>
                  Area profiles use fictional demo data only. No verified local
                  office address or phone number is listed for this area. The
                  public helplines above work across India.
                </span>
              </p>
            </div>
          )}
        </Card>
      </section>

      {/* Official information & trust */}
      <Card className="overflow-hidden">
        <div className="flex flex-col gap-5 p-5 sm:p-6">
          <div className="flex items-start gap-3.5">
            <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-brand text-accent">
              <ShieldCheck className="size-5" aria-hidden="true" />
            </span>
            <div>
              <h2 className="text-base font-extrabold tracking-tight text-ink sm:text-lg">
                Always verify important contact information through official
                government sources.
              </h2>
              <p className="mt-1.5 max-w-3xl text-sm leading-relaxed text-muted">
                Helpline numbers and services can change. If a number does not
                connect, or you are in danger, call 112. FIX MY CITY is an
                independent hackathon demo. It is not operated by the Jaipur
                Municipal Corporation, any other municipal body or any
                government department.
              </p>
            </div>
          </div>

          <div>
            <h3 className="text-xs font-bold uppercase tracking-[0.14em] text-brand/70">
              Official sources used
            </h3>
            <ul className="mt-3 divide-y divide-line rounded-2xl border border-line bg-ivory/50">
              {HELPLINES.map((item) => (
                <li
                  key={item.id}
                  className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1 px-4 py-2.5 text-xs"
                >
                  <span className="font-semibold text-ink">
                    {item.service}{" "}
                    <span className="font-mono">({item.number})</span>
                  </span>
                  <span className="text-muted">
                    {item.source} · Last verified {HELPLINE_LAST_VERIFIED}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            <p className="flex items-start gap-2.5 rounded-2xl border border-line bg-surface p-4 text-xs leading-relaxed text-muted">
              <Info className="mt-0.5 size-4 shrink-0 text-brand" aria-hidden="true" />
              <span>
                <span className="font-semibold text-ink/80">
                  Demo department directory.
                </span>{" "}
                Department names, responsibilities and area profiles are
                illustrative. No departmental phone number, email address or
                office contact has been verified, so every department shows
                &ldquo;Contact information not available&rdquo;.
              </span>
            </p>
            <p className="flex items-start gap-2.5 rounded-2xl border border-line bg-surface p-4 text-xs leading-relaxed text-muted">
              <Info className="mt-0.5 size-4 shrink-0 text-brand" aria-hidden="true" />
              <span>
                <span className="font-semibold text-ink/80">
                  Reporting here is a demo.
                </span>{" "}
                Submitting a complaint on FIX MY CITY saves it in your browser.
                It does not contact, notify or submit anything to a municipal
                department. Use official channels for real complaints.
              </span>
            </p>
          </div>
        </div>
      </Card>

      {/* Department details modal */}
      <Modal
        open={selectedDept !== null}
        onClose={() => setDeptId(null)}
        title={selectedDept ? selectedDept.name : "Department details"}
        description={
          selectedDept ? "Demo department directory entry" : undefined
        }
        size="lg"
        footer={
          selectedDept ? (
            <>
              <Button variant="outline" onClick={() => setDeptId(null)}>
                Close
              </Button>
              <ButtonLink
                href={`/dashboard/report?category=${selectedDept.id}`}
                leftIcon={<FilePlus2 className="size-4" aria-hidden="true" />}
              >
                Report This Type of Issue
              </ButtonLink>
            </>
          ) : undefined
        }
      >
        {selectedDept && (
          <div className="flex flex-col gap-5">
            <div className="flex items-start gap-3.5">
              <span
                className="flex size-11 shrink-0 items-center justify-center rounded-xl"
                style={{
                  backgroundColor: `${selectedDept.color}1a`,
                  color: selectedDept.color,
                }}
              >
                <SelectedDeptIcon className="size-5" aria-hidden="true" />
              </span>
              <div>
                <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-brand/70">
                  Demo department
                </p>
                <h3 className="mt-0.5 text-lg font-extrabold tracking-tight text-ink">
                  {selectedDept.name}
                </h3>
                <p className="mt-1 text-sm leading-relaxed text-muted">
                  {selectedDept.responsibility}
                </p>
              </div>
            </div>

            <div>
              <h4 className="text-xs font-bold uppercase tracking-[0.14em] text-brand/70">
                What this department handles
              </h4>
              <ul className="mt-2.5 flex flex-col gap-2">
                {selectedDept.handles.map((line) => (
                  <li
                    key={line}
                    className="flex items-start gap-2.5 text-sm leading-relaxed text-ink/80"
                  >
                    <span className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full bg-brand-soft text-brand">
                      <Check
                        className="size-3"
                        strokeWidth={3}
                        aria-hidden="true"
                      />
                    </span>
                    {line}
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="text-xs font-bold uppercase tracking-[0.14em] text-brand/70">
                Related complaint categories
              </h4>
              <div className="mt-2.5 flex flex-wrap gap-1.5">
                {selectedDept.categories.map((catId) => (
                  <Badge key={catId} variant="brand">
                    {categoryLabel(catId)}
                  </Badge>
                ))}
              </div>
              <p className="mt-2 text-xs leading-relaxed text-muted">
                Pick this category in the report form so your demo complaint is
                grouped with the right department.
              </p>
            </div>

            <div>
              <h4 className="text-xs font-bold uppercase tracking-[0.14em] text-brand/70">
                Contact information
              </h4>
              <div className="mt-2.5 rounded-2xl border border-line bg-ivory/60 p-4">
                <p className="text-sm font-bold text-ink">
                  {selectedDept.contact
                    ? [
                        selectedDept.contact.phone,
                        selectedDept.contact.email,
                      ]
                        .filter(Boolean)
                        .join(" · ")
                    : "Contact information not available"}
                </p>
                <p className="mt-1 text-xs leading-relaxed text-muted">
                  No official phone number, email address or office contact for
                  this department has been verified for this demo. For
                  emergencies, use the verified helplines above. For real
                  complaints, use official municipal channels.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-2.5 rounded-2xl border border-line bg-brand-soft/50 p-4 text-xs leading-relaxed text-brand">
              <Info className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
              <p>
                <span className="font-bold">Demo only.</span> Submitting a
                complaint on FIX MY CITY saves it in this browser. It does not
                contact this department or any municipal authority.
              </p>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}
