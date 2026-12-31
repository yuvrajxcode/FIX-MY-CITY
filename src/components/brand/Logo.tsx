import Link from "next/link";
import { cn } from "@/lib/utils";

type LogoProps = {
  href?: string;
  className?: string;
  /** Hide the wordmark and show only the mark. */
  iconOnly?: boolean;
  /** Use light text on dark surfaces. */
  inverted?: boolean;
  onClick?: () => void;
};

export function Logo({
  href = "/",
  className,
  iconOnly = false,
  inverted = false,
  onClick,
}: LogoProps) {
  return (
    <Link
      href={href}
      onClick={onClick}
      aria-label="FIX MY CITY home"
      className={cn(
        "group inline-flex items-center gap-2.5 rounded-xl",
        className
      )}
    >
      <span
        aria-hidden="true"
        className={cn(
          "flex size-9 items-center justify-center rounded-[10px] transition-transform duration-300 group-hover:-rotate-6",
          inverted ? "bg-accent text-brand" : "bg-brand text-accent"
        )}
      >
        <svg
          viewBox="0 0 24 24"
          fill="none"
          className="size-5"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M12 21s6.5-5.1 6.5-10.3A6.5 6.5 0 0 0 5.5 10.7C5.5 15.9 12 21 12 21Z"
            fill="currentColor"
          />
          <path
            d="m9 10.8 2.1 2.1 4-4.2"
            stroke={inverted ? "#C7F36B" : "#123C32"}
            strokeWidth="1.9"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </span>
      {!iconOnly && (
        <span
          className={cn(
            "text-[15px] font-extrabold tracking-tight",
            inverted ? "text-white" : "text-ink"
          )}
        >
          FIX{" "}
          <span
            className={cn(
              "font-semibold",
              inverted ? "text-accent" : "text-brand"
            )}
          >
            MY CITY
          </span>
        </span>
      )}
    </Link>
  );
}
