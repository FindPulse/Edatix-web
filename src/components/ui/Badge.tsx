import type { ReactNode } from "react";

interface BadgeProps {
  children: ReactNode;
  className?: string;
}

export default function Badge({ children, className = "" }: BadgeProps) {
  return (
    <span
      className={`inline-flex items-center rounded-md border border-rubber-700 bg-rubber-900/80 px-2.5 py-1 text-xs font-medium text-rim ${className}`.trim()}
    >
      {children}
    </span>
  );
}
