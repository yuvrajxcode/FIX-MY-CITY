"use client";

import { animate, useInView, useReducedMotion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";

type CountUpProps = {
  value: number;
  duration?: number;
  className?: string;
  /** Pad the displayed number to this many digits, e.g. 2 turns 8 into "08". */
  padStart?: number;
};

/**
 * Counts from 0 to `value` when it scrolls into view.
 * Shows the final value immediately for reduced-motion users.
 */
export function CountUp({
  value,
  duration = 1.6,
  className,
  padStart,
}: CountUpProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });
  const reduceMotion = useReducedMotion();
  const [display, setDisplay] = useState(reduceMotion ? value : 0);

  useEffect(() => {
    if (!inView || reduceMotion) return;

    const controls = animate(0, value, {
      duration,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (latest) => setDisplay(Math.round(latest)),
    });

    return () => controls.stop();
  }, [inView, reduceMotion, value, duration]);

  const label = padStart
    ? String(value).padStart(padStart, "0")
    : value.toLocaleString("en-IN");

  return (
    <span
      ref={ref}
      className={cn("tabular-nums", className)}
      aria-label={label}
    >
      {padStart ? String(display).padStart(padStart, "0") : display.toLocaleString("en-IN")}
    </span>
  );
}
