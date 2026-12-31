"use client";

import { AnimatePresence, motion } from "framer-motion";
import {
  Bell,
  ChevronRight,
  House,
  LifeBuoy,
  Menu,
  Settings,
  UserRound,
  X,
} from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { Logo } from "@/components/brand/Logo";
import { Badge } from "@/components/ui/Badge";
import type { NavItem, NavSection } from "@/config/navigation";
import { cn } from "@/lib/utils";

type AppShellProps = {
  nav: NavSection[];
  basePath: string;
  workspace: "citizen" | "authority";
  children: ReactNode;
  /** Extra low-priority links pinned to the bottom of the sidebar. */
  utilityNav?: NavItem[];
  /** Show the forest-green sidebar treatment. */
  sidebarTone?: "light" | "forest";
};

const workspaceMeta = {
  citizen: {
    label: "Citizen workspace",
    badge: "Citizen",
    crumb: "Dashboard",
    tipTitle: "Your voice matters",
    tipBody:
      "Clear reports with a photo and exact location get resolved faster.",
  },
  authority: {
    label: "Authority workspace",
    badge: "Authority",
    crumb: "Authority",
    tipTitle: "Service standard",
    tipBody:
      "Aim to acknowledge every new complaint within 24 hours of submission.",
  },
} as const;

const demoNotifications = [
  {
    id: "n1",
    title: "Your complaint was assigned",
    body: "FMC-2026-00124 is now with the Roads department.",
    time: "2 hours ago",
    href: "/dashboard/complaints",
  },
  {
    id: "n2",
    title: "Issue resolved near you",
    body: "Garbage accumulation near market has been cleared.",
    time: "Yesterday",
    href: "/dashboard/complaints",
  },
  {
    id: "n3",
    title: "New poll in your ward",
    body: "Vote on which issue Ward 12 should fix first.",
    time: "2 days ago",
    href: "/dashboard#poll",
  },
];

const demoProfile = {
  name: "Citizen",
  role: "Jaipur, Rajasthan",
  initials: "C",
};

const profileLinks = [
  { label: "Your Profile", href: "/dashboard/profile", icon: UserRound },
  { label: "Settings", href: "/dashboard/settings", icon: Settings },
  { label: "Help & Support", href: "/dashboard/help", icon: LifeBuoy },
];

function isActivePath(pathname: string, href: string, basePath: string) {
  if (href === basePath) return pathname === basePath;
  return pathname === href || pathname.startsWith(`${href}/`);
}

export function AppShell({
  nav,
  basePath,
  workspace,
  children,
  utilityNav,
  sidebarTone = "light",
}: AppShellProps) {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const [unreadNotifications, setUnreadNotifications] = useState(true);
  const notifRef = useRef<HTMLDivElement>(null);
  const profileRef = useRef<HTMLDivElement>(null);

  const meta = workspaceMeta[workspace];
  const isForest = sidebarTone === "forest";

  // Lock body scroll and close on Escape while the drawer is open.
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

  // Close header dropdowns on outside click or Escape.
  useEffect(() => {
    if (!notifOpen && !profileOpen) return;

    const onPointerDown = (event: PointerEvent) => {
      const target = event.target as Node;
      if (notifRef.current && !notifRef.current.contains(target)) {
        setNotifOpen(false);
      }
      if (profileRef.current && !profileRef.current.contains(target)) {
        setProfileOpen(false);
      }
    };

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setNotifOpen(false);
        setProfileOpen(false);
      }
    };

    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);

    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [notifOpen, profileOpen]);

  const allItems = [...nav.flatMap((section) => section.items), ...(utilityNav ?? [])];
  const currentItem = allItems.find((item) =>
    isActivePath(pathname, item.href, basePath)
  );
  const crumbLabel =
    pathname === basePath ? "Overview" : (currentItem?.label ?? "Workspace");

  const iconButton =
    "border-line bg-surface text-muted hover:border-line-strong hover:text-ink";

  const sidebarContent = (
    <div className="flex h-full flex-col">
      <div className="flex h-16 items-center justify-between px-5">
        <Logo href={basePath} inverted={isForest} onClick={() => setMobileOpen(false)} />
        <button
          type="button"
          onClick={() => setMobileOpen(false)}
          aria-label="Close navigation"
          className={cn(
            "flex size-9 items-center justify-center rounded-lg transition-colors lg:hidden",
            isForest
              ? "text-white/70 hover:bg-white/10 hover:text-white"
              : "text-muted hover:bg-ivory hover:text-ink"
          )}
        >
          <X className="size-4.5" aria-hidden="true" />
        </button>
      </div>

      <nav aria-label={`${meta.label} navigation`} className="flex-1 overflow-y-auto px-3 py-3">
        <div className="flex flex-col gap-5">
          {nav.map((section) => (
            <div key={section.title} className="flex flex-col gap-1">
              <p
                className={cn(
                  "px-3 pb-1.5 text-[11px] font-bold uppercase tracking-[0.14em]",
                  isForest ? "text-white/45" : "text-muted/80"
                )}
              >
                {section.title}
              </p>
              <ul className="flex flex-col gap-0.5">
                {section.items.map((item) => {
                  const active = isActivePath(pathname, item.href, basePath);
                  const Icon = item.icon;
                  return (
                    <li key={item.href}>
                      <Link
                        href={item.href}
                        onClick={() => setMobileOpen(false)}
                        aria-current={active ? "page" : undefined}
                        className={cn(
                          "group flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-semibold transition-colors duration-200",
                          isForest
                            ? active
                              ? "bg-accent text-brand-deep shadow-[0_10px_24px_-14px_rgba(0,0,0,0.65)]"
                              : "text-white/75 hover:bg-white/10 hover:text-white"
                            : active
                              ? "bg-brand text-white shadow-[0_8px_20px_-12px_rgba(18,60,50,0.7)]"
                              : "text-ink/80 hover:bg-brand-soft/70 hover:text-brand"
                        )}
                      >
                        <Icon
                          className={cn(
                            "size-[18px] shrink-0 transition-colors",
                            isForest
                              ? active
                                ? "text-brand"
                                : "text-white/55 group-hover:text-accent"
                              : active
                                ? "text-accent"
                                : "text-muted group-hover:text-brand"
                          )}
                          aria-hidden="true"
                        />
                        {item.label}
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </div>
      </nav>

      <div
        className={cn(
          "p-3",
          isForest && "border-t border-white/10"
        )}
      >
        {isForest ? (
          <>
            {utilityNav && utilityNav.length > 0 && (
              <ul className="mb-2 flex flex-col gap-0.5">
                {utilityNav.map((item) => {
                  const Icon = item.icon;
                  const active = isActivePath(pathname, item.href, basePath);
                  return (
                    <li key={item.href}>
                      <Link
                        href={item.href}
                        onClick={() => setMobileOpen(false)}
                        aria-current={active ? "page" : undefined}
                        className={cn(
                          "flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-semibold transition-colors duration-200",
                          active
                            ? "bg-white/15 text-white"
                            : "text-white/70 hover:bg-white/10 hover:text-white"
                        )}
                      >
                        <Icon
                          className={cn(
                            "size-[18px] shrink-0",
                            active ? "text-accent" : "text-white/55"
                          )}
                          aria-hidden="true"
                        />
                        {item.label}
                      </Link>
                    </li>
                  );
                })}
              </ul>
            )}

            <Link
              href="/dashboard/profile"
              onClick={() => setMobileOpen(false)}
              className="group flex items-center gap-3 rounded-xl border border-white/10 bg-white/[0.06] p-3 transition-colors hover:bg-white/[0.1]"
            >
              <span
                aria-hidden="true"
                className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-accent text-sm font-extrabold text-brand-deep"
              >
                {demoProfile.initials}
              </span>
              <span className="min-w-0 flex-1">
                <span className="block truncate text-sm font-bold text-white">
                  {demoProfile.name}
                </span>
                <span className="block truncate text-xs text-white/55">
                  {demoProfile.role}
                </span>
              </span>
              <ChevronRight
                className="size-4 shrink-0 text-white/40 transition-transform group-hover:translate-x-0.5 group-hover:text-accent"
                aria-hidden="true"
              />
            </Link>

            <Link
              href="/"
              onClick={() => setMobileOpen(false)}
              className="mt-2 flex items-center justify-center gap-2 rounded-xl px-3 py-2 text-xs font-semibold text-white/55 transition-colors hover:bg-white/10 hover:text-white"
            >
              <House className="size-3.5" aria-hidden="true" />
              Back to home
            </Link>
          </>
        ) : (
          <>
            <div className="rounded-2xl border border-line bg-ivory/80 p-4">
              <div className="flex items-center gap-2">
                <span aria-hidden="true" className="size-2 rounded-full bg-accent" />
                <p className="text-[13px] font-bold text-ink">{meta.tipTitle}</p>
              </div>
              <p className="mt-1.5 text-xs leading-relaxed text-muted">
                {meta.tipBody}
              </p>
            </div>
            <Link
              href="/"
              onClick={() => setMobileOpen(false)}
              className="mt-3 flex items-center justify-center rounded-xl px-3 py-2 text-xs font-semibold text-muted transition-colors hover:bg-ivory hover:text-brand"
            >
              Back to home
            </Link>
          </>
        )}
      </div>
    </div>
  );

  return (
    <div className="min-h-dvh bg-ivory">
      <a
        href="#main-content"
        className="sr-only z-[60] rounded-lg bg-brand px-4 py-2 text-sm font-semibold text-white focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
      >
        Skip to content
      </a>

      {/* Desktop sidebar */}
      <aside
        className={cn(
          "fixed inset-y-0 left-0 z-30 hidden w-72 lg:block",
          isForest
            ? "border-r border-white/10 bg-brand"
            : "border-r border-line bg-surface"
        )}
      >
        {sidebarContent}
      </aside>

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
              onClick={() => setMobileOpen(false)}
            />
            <motion.aside
              aria-label="Navigation"
              className={cn(
                "relative h-full w-[17.5rem] max-w-[82vw] shadow-lift",
                isForest
                  ? "bg-brand"
                  : "border-r border-line bg-surface"
              )}
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ duration: 0.26, ease: [0.22, 1, 0.36, 1] }}
            >
              {sidebarContent}
            </motion.aside>
          </div>
        )}
      </AnimatePresence>

      <div className="flex min-h-dvh flex-col lg:pl-72">
        {/* Top bar */}
        <header className="sticky top-0 z-20 border-b border-line bg-ivory">
          <div className="flex h-16 items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">
            <div className="flex min-w-0 items-center gap-3">
              <button
                type="button"
                onClick={() => setMobileOpen(true)}
                aria-label="Open navigation"
                aria-expanded={mobileOpen}
                className="flex size-10 shrink-0 items-center justify-center rounded-xl border border-line bg-surface text-ink transition-colors hover:border-line-strong lg:hidden"
              >
                <Menu className="size-5" aria-hidden="true" />
              </button>
              <Logo href={basePath} className="sm:hidden" />

              {/* Breadcrumb */}
              <nav aria-label="Breadcrumb" className="hidden min-w-0 sm:block">
                <ol className="flex items-center gap-1.5 text-sm">
                  <li>
                    <Link
                      href={basePath}
                      className="font-medium text-muted transition-colors hover:text-brand"
                    >
                      {meta.crumb}
                    </Link>
                  </li>
                  <li aria-hidden="true">
                    <ChevronRight className="size-3.5 text-muted/60" />
                  </li>
                  <li
                    aria-current="page"
                    className="truncate font-bold text-ink"
                  >
                    {crumbLabel}
                  </li>
                </ol>
              </nav>
            </div>

            <div className="flex shrink-0 items-center gap-2">
              {workspace === "citizen" ? (
                <span className="hidden items-center gap-1.5 rounded-full border border-line bg-surface px-3 py-1.5 text-xs font-semibold text-ink/75 md:inline-flex">
                  <span
                    aria-hidden="true"
                    className="size-1.5 rounded-full bg-accent ring-2 ring-brand/10"
                  />
                  Jaipur, Rajasthan
                </span>
              ) : (
                <Badge variant="brand" className="hidden sm:inline-flex">
                  {meta.badge}
                </Badge>
              )}

              {/* Notifications */}
              <div className="relative" ref={notifRef}>
                <button
                  type="button"
                  onClick={() => {
                    setNotifOpen((open) => !open);
                    setProfileOpen(false);
                  }}
                  aria-label={
                    unreadNotifications
                      ? "Notifications, unread alerts"
                      : "Notifications"
                  }
                  aria-haspopup="true"
                  aria-expanded={notifOpen}
                  className={cn(
                    "relative flex size-10 items-center justify-center rounded-xl border transition-colors",
                    iconButton
                  )}
                >
                  <Bell className="size-4.5" aria-hidden="true" />
                  {unreadNotifications && (
                    <span
                      aria-hidden="true"
                      className="absolute right-2 top-2 size-2 rounded-full bg-danger ring-2 ring-ivory"
                    />
                  )}
                </button>

                <AnimatePresence>
                  {notifOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: 8, scale: 0.98 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 6, scale: 0.98 }}
                      transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
                      className="absolute right-0 top-[calc(100%+10px)] z-50 w-80 max-w-[calc(100vw-2rem)] overflow-hidden rounded-2xl border border-line bg-surface shadow-lift"
                    >
                      <div className="flex items-center justify-between gap-3 border-b border-line px-4 py-3">
                        <p className="text-sm font-bold text-ink">Notifications</p>
                        <button
                          type="button"
                          onClick={() => setUnreadNotifications(false)}
                          disabled={!unreadNotifications}
                          className="text-xs font-semibold text-brand transition-colors hover:text-brand-deep disabled:cursor-default disabled:text-muted/60"
                        >
                          {unreadNotifications ? "Mark all as read" : "All caught up"}
                        </button>
                      </div>
                      <ul className="max-h-80 overflow-y-auto p-2">
                        {demoNotifications.map((note) => (
                          <li key={note.id}>
                            <Link
                              href={note.href}
                              onClick={() => {
                                setNotifOpen(false);
                                setUnreadNotifications(false);
                              }}
                              className="flex items-start gap-3 rounded-xl px-3 py-2.5 transition-colors hover:bg-ivory"
                            >
                              <span
                                aria-hidden="true"
                                className={cn(
                                  "mt-1.5 size-2 shrink-0 rounded-full",
                                  unreadNotifications ? "bg-brand" : "bg-line-strong"
                                )}
                              />
                              <span className="min-w-0">
                                <span className="block text-[13px] font-bold text-ink">
                                  {note.title}
                                </span>
                                <span className="mt-0.5 block text-xs leading-relaxed text-muted">
                                  {note.body}
                                </span>
                                <span className="mt-1 block text-[11px] text-muted/80">
                                  {note.time}
                                </span>
                              </span>
                            </Link>
                          </li>
                        ))}
                      </ul>
                      <p className="border-t border-line px-4 py-2.5 text-[11px] text-muted">
                        Demo alerts for preview.
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Profile menu */}
              <div className="relative" ref={profileRef}>
                <button
                  type="button"
                  onClick={() => {
                    setProfileOpen((open) => !open);
                    setNotifOpen(false);
                  }}
                  aria-label="Open profile menu"
                  aria-haspopup="menu"
                  aria-expanded={profileOpen}
                  className="flex items-center gap-1.5 rounded-xl bg-brand p-1 pr-1.5 text-accent transition-colors hover:bg-brand-deep"
                >
                  <span
                    aria-hidden="true"
                    className="flex size-8 items-center justify-center rounded-lg text-sm font-extrabold"
                  >
                    {demoProfile.initials}
                  </span>
                  <ChevronRight
                    className={cn(
                      "size-3.5 rotate-90 transition-transform",
                      profileOpen && "-rotate-90"
                    )}
                    aria-hidden="true"
                  />
                </button>

                <AnimatePresence>
                  {profileOpen && (
                    <motion.div
                      role="menu"
                      aria-label="Profile menu"
                      initial={{ opacity: 0, y: 8, scale: 0.98 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 6, scale: 0.98 }}
                      transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
                      className="absolute right-0 top-[calc(100%+10px)] z-50 w-64 overflow-hidden rounded-2xl border border-line bg-surface shadow-lift"
                    >
                      <div className="flex items-center gap-3 border-b border-line px-4 py-3.5">
                        <span
                          aria-hidden="true"
                          className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-brand text-sm font-extrabold text-accent"
                        >
                          {demoProfile.initials}
                        </span>
                        <div className="min-w-0">
                          <p className="truncate text-sm font-bold text-ink">
                            {demoProfile.name}
                          </p>
                          <p className="truncate text-xs text-muted">
                            {demoProfile.role}
                          </p>
                        </div>
                      </div>
                      <ul className="p-2">
                        {profileLinks.map((link) => {
                          const Icon = link.icon;
                          return (
                            <li key={link.href}>
                              <Link
                                href={link.href}
                                role="menuitem"
                                onClick={() => setProfileOpen(false)}
                                className="flex items-center gap-2.5 rounded-xl px-3 py-2.5 text-sm font-semibold text-ink/80 transition-colors hover:bg-ivory hover:text-brand"
                              >
                                <Icon className="size-4 text-muted" aria-hidden="true" />
                                {link.label}
                              </Link>
                            </li>
                          );
                        })}
                      </ul>
                      <div className="border-t border-line p-2">
                        <Link
                          href="/"
                          role="menuitem"
                          onClick={() => setProfileOpen(false)}
                          className="flex items-center gap-2.5 rounded-xl px-3 py-2.5 text-sm font-semibold text-ink/80 transition-colors hover:bg-ivory hover:text-brand"
                        >
                          <House className="size-4 text-muted" aria-hidden="true" />
                          Back to Home
                        </Link>
                      </div>
                      <p className="border-t border-line px-4 py-2.5 text-[11px] text-muted">
                        Demo profile for preview.
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>
          </div>
        </header>

        <main
          id="main-content"
          className="mx-auto w-full max-w-[1400px] flex-1 px-4 py-6 sm:px-6 lg:px-8 lg:py-8"
        >
          {children}
        </main>
      </div>
    </div>
  );
}
