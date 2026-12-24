import type {SVGProps} from 'react';

export interface ChevronDownIconProps extends SVGProps<SVGSVGElement> {
  /** Width and height in px — icons are square. */
  size?: number;
  strokeWidth?: number;
}

/** Chevron down icon — 24×24 grid, stroke-based, inherits currentColor. */
export function ChevronDownIcon({size = 20, strokeWidth = 1.75, className, ...rest}: ChevronDownIconProps) {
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
      <path d="M6 9l6 6 6-6" />
    </svg>
  );
}
