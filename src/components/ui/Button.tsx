import Link, { type LinkProps } from "next/link";
import type { ButtonHTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/utils";

type Variant = "primary" | "secondary" | "outline" | "ghost";
type Size = "sm" | "md" | "lg" | "icon";

const base =
  "inline-flex select-none items-center justify-center gap-2 whitespace-nowrap rounded-xl font-semibold transition-all duration-200 ease-out active:scale-[0.98] disabled:pointer-events-none disabled:opacity-50";

const variants: Record<Variant, string> = {
  primary:
    "bg-brand text-white shadow-[0_1px_2px_rgba(18,60,50,0.25)] hover:bg-brand-deep hover:shadow-[0_10px_24px_-12px_rgba(18,60,50,0.65)]",
  secondary:
    "bg-accent text-brand-deep shadow-[0_1px_2px_rgba(18,60,50,0.16)] hover:bg-[#b9e85c] hover:shadow-[0_10px_24px_-14px_rgba(18,60,50,0.5)]",
  outline:
    "border border-line-strong bg-surface text-ink hover:border-brand/40 hover:bg-brand-soft/60 hover:text-brand",
  ghost: "text-ink hover:bg-brand-soft hover:text-brand",
};

const sizes: Record<Size, string> = {
  sm: "h-9 px-3.5 text-[13px]",
  md: "h-11 px-5 text-sm",
  lg: "h-12 px-6 text-[15px]",
  icon: "size-10 p-0",
};

export type ButtonStyleOptions = {
  variant?: Variant;
  size?: Size;
  className?: string;
};

/** Shared class builder so links and buttons look identical. */
export function buttonStyles({
  variant = "primary",
  size = "md",
  className,
}: ButtonStyleOptions = {}) {
  return cn(base, variants[variant], sizes[size], className);
}

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> &
  ButtonStyleOptions & {
    leftIcon?: ReactNode;
    rightIcon?: ReactNode;
  };

export function Button({
  variant,
  size,
  className,
  leftIcon,
  rightIcon,
  children,
  type = "button",
  ...props
}: ButtonProps) {
  return (
    <button
      type={type}
      className={buttonStyles({ variant, size, className })}
      {...props}
    >
      {leftIcon}
      {children}
      {rightIcon}
    </button>
  );
}

type ButtonLinkProps = LinkProps &
  ButtonStyleOptions & {
    children: ReactNode;
    leftIcon?: ReactNode;
    rightIcon?: ReactNode;
    "aria-label"?: string;
  };

export function ButtonLink({
  variant,
  size,
  className,
  leftIcon,
  rightIcon,
  children,
  ...props
}: ButtonLinkProps) {
  return (
    <Link className={buttonStyles({ variant, size, className })} {...props}>
      {leftIcon}
      {children}
      {rightIcon}
    </Link>
  );
}
