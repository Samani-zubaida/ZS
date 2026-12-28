import type { ReactNode } from "react";

interface SectionContainerProps {
  children: ReactNode;
  className?: string;
}

/**
 * Shared full-width responsive layout container aligning all portfolio sections
 * to identical left and right vertical guidelines across breakpoints:
 * 16px (base/sm), 24px (md), 40px (lg), 56px (xl), and 80px (2xl).
 */
export function SectionContainer({
  children,
  className = "",
}: SectionContainerProps) {
  return <div className={`section-gutter ${className}`}>{children}</div>;
}
