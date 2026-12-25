import type {SVGProps} from 'react';

export interface BracesIconProps extends SVGProps<SVGSVGElement> {
  /** Width and height in px — icons are square. */
  size?: number;
  strokeWidth?: number;
}

/** Braces icon — 24×24 grid, stroke-based, inherits currentColor. */
export function BracesIcon({size = 20, strokeWidth = 1.75, className, ...rest}: BracesIconProps) {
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
      <path d="M8.5 3.8c-1.6 0-2.2.7-2.2 2v3.6c0 1.2-.7 2-1.8 2.6 1.1.6 1.8 1.4 1.8 2.6v3.6c0 1.3.6 2 2.2 2" />
      <path d="M15.5 3.8c1.6 0 2.2.7 2.2 2v3.6c0 1.2.7 2 1.8 2.6-1.1.6-1.8 1.4-1.8 2.6v3.6c0 1.3-.6 2-2.2 2" />
    </svg>
  );
}
