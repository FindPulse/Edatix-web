import Link from "next/link";
import type { ReactNode } from "react";

type Variant = "chrome" | "rim" | "ghost" | "chromeInverse";
type Size = "sm" | "md" | "lg";

const variantClass: Record<Variant, string> = {
  chrome:
    "bg-chrome text-chrome-ink hover:bg-white font-semibold transition-colors",
  rim: "border border-rim text-rim hover:bg-rubber-800 hover:text-chrome font-semibold transition-colors",
  ghost:
    "border border-rubber-700 text-chrome hover:border-rim hover:text-white font-semibold transition-colors",
  chromeInverse:
    "bg-rubber-950 text-chrome hover:bg-rubber-900 font-semibold transition-colors",
};

const sizeClass: Record<Size, string> = {
  sm: "px-4 py-2 text-sm rounded-md",
  md: "px-6 py-3 text-base rounded-md",
  lg: "px-7 py-3.5 text-base rounded-md",
};

interface ButtonProps {
  href?: string;
  children: ReactNode;
  variant?: Variant;
  size?: Size;
  className?: string;
  type?: "button" | "submit";
  disabled?: boolean;
  onClick?: () => void;
  trackEvent?: string;
  trackLabel?: string;
}

export default function Button({
  href,
  children,
  variant = "chrome",
  size = "md",
  className = "",
  type = "button",
  disabled,
  onClick,
  trackEvent,
  trackLabel,
}: ButtonProps) {
  const classes = `inline-flex items-center justify-center ${variantClass[variant]} ${sizeClass[size]} ${className}`.trim();

  if (href) {
    return (
      <Link
        href={href}
        className={classes}
        onClick={onClick}
        data-track-event={trackEvent}
        data-track-label={trackLabel}
      >
        {children}
      </Link>
    );
  }

  return (
    <button
      type={type}
      disabled={disabled}
      onClick={onClick}
      className={`${classes} disabled:opacity-60`}
      data-track-event={trackEvent}
      data-track-label={trackLabel}
    >
      {children}
    </button>
  );
}
