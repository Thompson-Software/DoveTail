import type {SVGProps} from 'react';

export interface SparklesIconProps extends SVGProps<SVGSVGElement> {
  /** Width and height in px — icons are square. */
  size?: number;
  strokeWidth?: number;
}

/** Sparkles icon — 24×24 grid, stroke-based, inherits currentColor. */
export function SparklesIcon({size = 20, strokeWidth = 1.75, className, ...rest}: SparklesIconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
      {...rest}>
      <path d="M12 4.5c.55 3.4 2.1 5.5 5.7 6.1-3.6.8-5.15 3-5.7 6.4-.55-3.4-2.1-5.6-5.7-6.4 3.6-.6 5.15-2.7 5.7-6.1z" />
      <path d="M18.7 14.8c.25 1.5.95 2.4 2.5 2.7-1.55.3-2.25 1.2-2.5 2.7-.25-1.5-.95-2.4-2.5-2.7 1.55-.3 2.25-1.2 2.5-2.7z" />
      <path d="M5.6 16.9c.2 1.2.75 1.9 1.95 2.1-1.2.2-1.75 1-1.95 2.1-.2-1.2-.75-1.9-1.95-2.1 1.2-.2 1.75-.9 1.95-2.1z" />
    </svg>
  );
}
