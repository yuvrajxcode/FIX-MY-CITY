"use client";

import {
  AnimatePresence,
  motion,
  useReducedMotion,
  type MotionProps,
} from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  Info,
  LoaderCircle,
  Send,
} from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { IssueDetailsStep } from "@/components/report/IssueDetailsStep";
import { LocationStep } from "@/components/report/LocationStep";
import { ReviewStep } from "@/components/report/ReviewStep";
import { StepProgress } from "@/components/report/StepProgress";
import { SubmitSuccess } from "@/components/report/SubmitSuccess";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import {
  emptyReportDraft,
  geoErrorMessage,
  getMediaKind,
  ISSUE_CATEGORIES,
  MAX_MEDIA_FILES,
  saveComplaint,
  validateConsent,
  validateIssueDetails,
  validateLocation,
  validateMediaFile,
  type GeoState,
  type MediaItem,
  type ReportDraft,
  type ReportErrors,
  type StoredComplaint,
} from "@/lib/report-issue";
import { cn } from "@/lib/utils";

const STEPS = ["Issue Details", "Location", "Review & Submit"] as const;

type Phase = "form" | "submitting" | "success";

export function ReportIssueWizard() {
  const reduce = useReducedMotion();
  const topRef = useRef<HTMLDivElement>(null);

  const [step, setStep] = useState(0);
  const [phase, setPhase] = useState<Phase>("form");
  const [draft, setDraft] = useState<ReportDraft>(emptyReportDraft);

  // Optional preselect from a link such as /dashboard/report?category=footpath.
  // Runs after mount so the static page hydrates without a mismatch, and only
  // fills the category when the user has not started the form yet.
  useEffect(() => {
    const requested = new URLSearchParams(window.location.search).get(
      "category"
    );
    const match = ISSUE_CATEGORIES.find((item) => item.id === requested);
    if (!match) return;

    const timer = window.setTimeout(() => {
      setDraft((prev) =>
        prev.category === "" &&
        prev.title === "" &&
        prev.description === ""
          ? { ...prev, category: match.id }
          : prev
      );
    }, 0);
    return () => window.clearTimeout(timer);
  }, []);
  const [media, setMedia] = useState<MediaItem[]>([]);
  const [mediaErrors, setMediaErrors] = useState<string[]>([]);
  const [consent, setConsent] = useState(false);
  const [errors, setErrors] = useState<ReportErrors>({});
  const [geo, setGeo] = useState<GeoState>({ status: "idle" });
  const [submitted, setSubmitted] = useState<StoredComplaint | null>(null);

  const scrollToTop = () => {
    topRef.current?.scrollIntoView({
      behavior: reduce ? "auto" : "smooth",
      block: "start",
    });
  };

  const updateDraft = (patch: Partial<ReportDraft>) => {
    setDraft((prev) => ({ ...prev, ...patch }));
    setErrors((prev) => {
      const keys = Object.keys(prev);
      if (keys.length === 0) return prev;
      const next = { ...prev };
      let changed = false;
      (Object.keys(patch) as (keyof ReportDraft)[]).forEach((key) => {
        if (key in next) {
          delete next[key as keyof ReportErrors];
          changed = true;
        }
      });
      return changed ? next : prev;
    });
  };

  const goToStep = (next: number) => {
    setErrors({});
    setStep(next);
    scrollToTop();
  };

  const handleNext = () => {
    if (step === 0) {
      const stepErrors = validateIssueDetails(draft);
      setErrors(stepErrors);
      if (Object.keys(stepErrors).length > 0) return;
      goToStep(1);
    } else if (step === 1) {
      const stepErrors = validateLocation(draft);
      setErrors(stepErrors);
      if (Object.keys(stepErrors).length > 0) return;
      goToStep(2);
    }
  };

  const addFiles = (files: File[]) => {
    const messages: string[] = [];
    const accepted: MediaItem[] = [];
    let count = media.length;

    for (const file of files) {
      if (count >= MAX_MEDIA_FILES) {
        messages.push(`You can add up to ${MAX_MEDIA_FILES} files in total.`);
        break;
      }
      const problem = validateMediaFile(file);
      if (problem) {
        messages.push(`${file.name}: ${problem}`);
        continue;
      }
      const kind = getMediaKind(file);
      if (!kind) continue;
      accepted.push({
        id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
        file,
        url: URL.createObjectURL(file),
        kind,
      });
      count += 1;
    }

    if (accepted.length > 0) {
      setMedia((prev) => [...prev, ...accepted]);
    }
    setMediaErrors(messages);
  };

  const removeMedia = (id: string) => {
    const target = media.find((item) => item.id === id);
    if (target) URL.revokeObjectURL(target.url);
    setMedia((prev) => prev.filter((item) => item.id !== id));
    setMediaErrors([]);
  };

  const requestLocation = () => {
    if (typeof navigator === "undefined" || !("geolocation" in navigator)) {
      setGeo({
        status: "error",
        message:
          "This browser does not support location access. Enter the address manually below.",
      });
      return;
    }

    setGeo({ status: "loading" });
    navigator.geolocation.getCurrentPosition(
      (position) => {
        setGeo({
          status: "success",
          coords: {
            lat: position.coords.latitude,
            lng: position.coords.longitude,
            accuracy: position.coords.accuracy,
          },
        });
      },
      (error) => {
        setGeo({ status: "error", message: geoErrorMessage(error.code) });
      },
      { enableHighAccuracy: true, timeout: 10000, maximumAge: 60000 }
    );
  };

  const handleSubmit = async () => {
    const allErrors: ReportErrors = {
      ...validateIssueDetails(draft),
      ...validateLocation(draft),
      ...validateConsent(consent),
    };

    if (Object.keys(allErrors).length > 0) {
      setErrors(allErrors);
      if (allErrors.category || allErrors.title || allErrors.description) {
        setStep(0);
      } else if (
        allErrors.address ||
        allErrors.area ||
        allErrors.city ||
        allErrors.pinCode ||
        allErrors.severity
      ) {
        setStep(1);
      }
      scrollToTop();
      return;
    }

    setErrors({});
    setPhase("submitting");

    // Short, honest wait so the loading state is visible. No network call.
    await new Promise((resolve) => window.setTimeout(resolve, 1400));

    const record = saveComplaint({
      draft,
      media: media.map(({ file, kind }) => ({
        name: file.name,
        kind,
        size: file.size,
      })),
      coordinates:
        geo.status === "success"
          ? { lat: geo.coords.lat, lng: geo.coords.lng }
          : null,
    });
    setSubmitted(record);
    setPhase("success");
    scrollToTop();
  };

  const resetAll = () => {
    media.forEach((item) => URL.revokeObjectURL(item.url));
    setDraft(emptyReportDraft);
    setMedia([]);
    setMediaErrors([]);
    setConsent(false);
    setErrors({});
    setGeo({ status: "idle" });
    setSubmitted(null);
    setStep(0);
    setPhase("form");
    scrollToTop();
  };

  const detailsValid = Object.keys(validateIssueDetails(draft)).length === 0;
  const locationValid = Object.keys(validateLocation(draft)).length === 0;

  const checklist = [
    {
      label: "Issue details",
      hint: "Category, title, description and media.",
      done: detailsValid,
    },
    {
      label: "Location and severity",
      hint: "Address details and how serious it is.",
      done: locationValid,
    },
    {
      label: "Review and consent",
      hint: "Check the summary and confirm it is accurate.",
      done: detailsValid && locationValid && consent,
    },
  ];

  const stepMotion: MotionProps = reduce
    ? { initial: false }
    : {
        initial: { opacity: 0, x: 18 },
        animate: { opacity: 1, x: 0 },
        exit: { opacity: 0, x: -14 },
        transition: { duration: 0.22, ease: [0.22, 1, 0.36, 1] },
      };

  const fadeMotion: MotionProps = reduce
    ? { initial: false, transition: { duration: 0 } }
    : {
        initial: { opacity: 0, y: 10 },
        animate: { opacity: 1, y: 0 },
        exit: { opacity: 0, y: -6 },
        transition: { duration: 0.24, ease: [0.22, 1, 0.36, 1] },
      };

  return (
    <div ref={topRef} className="scroll-mt-24">
      <AnimatePresence mode="wait" initial={false}>
        {phase === "success" && submitted ? (
          <motion.div key="success" {...fadeMotion}>
            <SubmitSuccess complaint={submitted} onReportAnother={resetAll} />
          </motion.div>
        ) : phase === "submitting" ? (
          <motion.div key="submitting" {...fadeMotion}>
            <Card className="mx-auto flex w-full max-w-xl flex-col items-center px-6 py-12 text-center sm:py-16">
              <span className="flex size-16 items-center justify-center rounded-2xl bg-brand text-accent">
                <LoaderCircle
                  className="size-7 animate-spin"
                  aria-hidden="true"
                />
              </span>
              <Badge variant="neutral" className="mt-5">
                Demo submission
              </Badge>
              <h2
                role="status"
                aria-live="polite"
                className="mt-3 text-xl font-extrabold tracking-tight text-ink"
              >
                Registering your complaint…
              </h2>
              <p className="mt-2 max-w-sm text-sm leading-relaxed text-muted">
                Creating a complaint ID and saving the record in this browser.
                This takes a moment.
              </p>
            </Card>
          </motion.div>
        ) : (
          <motion.div
            key="form"
            {...fadeMotion}
            className="grid items-start gap-6 xl:grid-cols-[minmax(0,1fr)_320px]"
          >
            <div className="flex min-w-0 flex-col gap-5">
              <StepProgress
                steps={STEPS}
                current={step}
                onStepClick={(index) => index < step && goToStep(index)}
              />

              <Card className="overflow-hidden">
                <div className="px-5 py-6 sm:px-8 sm:py-8">
                  <AnimatePresence mode="wait" initial={false}>
                    <motion.div key={step} {...stepMotion}>
                      {step === 0 && (
                        <IssueDetailsStep
                          draft={draft}
                          errors={errors}
                          media={media}
                          mediaErrors={mediaErrors}
                          onUpdate={updateDraft}
                          onAddFiles={addFiles}
                          onRemoveMedia={removeMedia}
                        />
                      )}
                      {step === 1 && (
                        <LocationStep
                          draft={draft}
                          errors={errors}
                          geo={geo}
                          onUpdate={updateDraft}
                          onUseLocation={requestLocation}
                          onClearLocation={() => setGeo({ status: "idle" })}
                        />
                      )}
                      {step === 2 && (
                        <ReviewStep
                          draft={draft}
                          media={media}
                          consent={consent}
                          errors={errors}
                          coordinates={
                            geo.status === "success"
                              ? { lat: geo.coords.lat, lng: geo.coords.lng }
                              : null
                          }
                          onEdit={(target) => goToStep(target)}
                          onConsentChange={(checked) => {
                            setConsent(checked);
                            if (checked) {
                              setErrors((prev) => {
                                if (!prev.consent) return prev;
                                const next = { ...prev };
                                delete next.consent;
                                return next;
                              });
                            }
                          }}
                        />
                      )}
                    </motion.div>
                  </AnimatePresence>
                </div>

                {/* Footer actions */}
                <div className="flex flex-col-reverse gap-3 border-t border-line bg-ivory/50 px-5 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-8">
                  <p className="text-xs text-muted">
                    Step {step + 1} of 3 ·{" "}
                    <span className="font-semibold text-ink">
                      {STEPS[step]}
                    </span>
                  </p>
                  <div className="flex flex-col-reverse gap-2 sm:flex-row sm:items-center">
                    {step > 0 && (
                      <Button
                        variant="outline"
                        onClick={() => goToStep(step - 1)}
                        leftIcon={
                          <ArrowLeft className="size-4" aria-hidden="true" />
                        }
                      >
                        Back
                      </Button>
                    )}
                    {step < 2 ? (
                      <Button
                        onClick={handleNext}
                        rightIcon={
                          <ArrowRight className="size-4" aria-hidden="true" />
                        }
                      >
                        {step === 0
                          ? "Continue to Location"
                          : "Continue to Review"}
                      </Button>
                    ) : (
                      <Button
                        onClick={handleSubmit}
                        leftIcon={<Send className="size-4" aria-hidden="true" />}
                      >
                        Submit Complaint
                      </Button>
                    )}
                  </div>
                </div>
              </Card>
            </div>

            {/* Side rail */}
            <aside className="hidden flex-col gap-4 xl:sticky xl:top-24 xl:flex">
              <Card className="p-5">
                <h2 className="text-sm font-bold text-ink">Your progress</h2>
                <ul className="mt-3.5 flex flex-col gap-3">
                  {checklist.map((item, index) => (
                    <li key={item.label} className="flex items-start gap-2.5">
                      <span
                        className={cn(
                          "mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full border",
                          item.done
                            ? "border-brand bg-brand text-accent"
                            : "border-line-strong bg-ivory text-muted"
                        )}
                      >
                        {item.done ? (
                          <Check
                            className="size-3"
                            strokeWidth={3}
                            aria-hidden="true"
                          />
                        ) : (
                          <span
                            aria-hidden="true"
                            className="text-[10px] font-bold"
                          >
                            {index + 1}
                          </span>
                        )}
                      </span>
                      <span>
                        <span
                          className={cn(
                            "block text-[13px] font-bold",
                            item.done ? "text-ink" : "text-ink/75"
                          )}
                        >
                          {item.label}
                        </span>
                        <span className="block text-xs leading-relaxed text-muted">
                          {item.hint}
                        </span>
                      </span>
                    </li>
                  ))}
                </ul>
              </Card>

              <Card className="p-5">
                <h2 className="text-sm font-bold text-ink">
                  Tips for a clear report
                </h2>
                <ul className="mt-3 flex list-disc flex-col gap-2 pl-4 text-xs leading-relaxed text-muted marker:text-brand/50">
                  <li>Choose the closest category so the right team can act.</li>
                  <li>
                    Mention the exact spot and how long the problem has been
                    there.
                  </li>
                  <li>
                    Add a clear photo that shows the issue in daylight, if you
                    can.
                  </li>
                </ul>
              </Card>

              <div className="flex items-start gap-2.5 rounded-2xl border border-line bg-brand-soft/50 p-4 text-xs leading-relaxed text-brand">
                <Info className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
                <p>
                  <span className="font-bold">Demo mode.</span> This form saves
                  the complaint in this browser only. No municipal authority
                  receives it.
                </p>
              </div>
            </aside>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
