"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, FilePlus2, Menu, X } from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";
import { Logo } from "@/components/brand/Logo";
import { ButtonLink, buttonStyles } from "@/components/ui/Button";

const navLinks = [
  { label: "Home", href: "#top" },
  { label: "Explore Issues", href: "#issues" },
  { label: "How It Works", href: "#how-it-works" },
  { label: "About", href: "#impact" },
];

/** Entry point for reporting a civic issue. */
export const REPORT_HREF = "/dashboard/report";

export function SiteHeader() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMobileOpen(false);
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    document.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [mobileOpen]);

  const closeMobile = () => setMobileOpen(false);

  return (
    <header
      className={`sticky top-0 z-40 border-b bg-ivory transition-[border-color,box-shadow] duration-300 ${
        scrolled
          ? "border-line shadow-[0_8px_30px_-24px_rgba(23,34,30,0.45)]"
          : "border-transparent"
      }`}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-5 sm:px-8 lg:h-[72px]">
        <Logo onClick={closeMobile} />

        <nav aria-label="Primary" className="hidden items-center gap-0.5 lg:flex">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="group relative rounded-lg px-3.5 py-2 text-sm font-semibold text-ink/70 transition-colors duration-200 hover:text-brand"
            >
              {link.label}
              <span
                aria-hidden="true"
                className="absolute inset-x-3.5 -bottom-0.5 h-0.5 origin-left scale-x-0 rounded-full bg-accent transition-transform duration-300 group-hover:scale-x-100"
              />
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-2 lg:flex">
          <Link
            href="#join"
            className={buttonStyles({ variant: "ghost", size: "md" })}
          >
            Sign In
          </Link>
          <ButtonLink
            href={REPORT_HREF}
            size="md"
            leftIcon={<FilePlus2 className="size-4" aria-hidden="true" />}
            rightIcon={<ArrowRight className="size-4" aria-hidden="true" />}
          >
            Report an Issue
          </ButtonLink>
        </div>

        {/* Mobile controls */}
        <div className="flex items-center gap-2 lg:hidden">
          <Link
            href={REPORT_HREF}
            className={buttonStyles({
              variant: "primary",
              size: "sm",
              className: "hidden sm:inline-flex",
            })}
          >
            Report an Issue
          </Link>
          <button
            type="button"
            onClick={() => setMobileOpen(true)}
            aria-label="Open navigation menu"
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation"
            className="flex size-10 items-center justify-center rounded-xl border border-line bg-surface text-ink transition-colors hover:border-line-strong"
          >
            <Menu className="size-5" aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* Mobile drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <div className="fixed inset-0 z-50 lg:hidden">
            <motion.div
              aria-hidden="true"
              className="absolute inset-0 bg-brand-deep/45 backdrop-blur-sm"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={closeMobile}
            />
            <motion.aside
              id="mobile-navigation"
              aria-label="Mobile navigation"
              className="absolute right-0 top-0 flex h-full w-[19rem] max-w-[86vw] flex-col border-l border-line bg-surface shadow-lift"
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="flex h-16 items-center justify-between border-b border-line px-5">
                <Logo onClick={closeMobile} />
                <button
                  type="button"
                  onClick={closeMobile}
                  aria-label="Close navigation menu"
                  className="flex size-9 items-center justify-center rounded-lg text-muted transition-colors hover:bg-ivory hover:text-ink"
                >
                  <X className="size-4.5" aria-hidden="true" />
                </button>
              </div>

              <nav aria-label="Mobile primary" className="flex-1 overflow-y-auto px-3 py-4">
                <ul className="flex flex-col gap-0.5">
                  {navLinks.map((link) => (
                    <li key={link.href}>
                      <a
                        href={link.href}
                        onClick={closeMobile}
                        className="block rounded-xl px-4 py-3 text-[15px] font-semibold text-ink/80 transition-colors hover:bg-brand-soft/70 hover:text-brand"
                      >
                        {link.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </nav>

              <div className="flex flex-col gap-2 border-t border-line p-4">
                <ButtonLink
                  href={REPORT_HREF}
                  onClick={closeMobile}
                  size="lg"
                  leftIcon={<FilePlus2 className="size-4.5" aria-hidden="true" />}
                >
                  Report an Issue
                </ButtonLink>
                <Link
                  href="#join"
                  onClick={closeMobile}
                  className={buttonStyles({ variant: "outline", size: "lg" })}
                >
                  Sign In
                </Link>
              </div>
            </motion.aside>
          </div>
        )}
      </AnimatePresence>
    </header>
  );
}
