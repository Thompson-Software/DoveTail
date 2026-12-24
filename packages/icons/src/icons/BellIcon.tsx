import type {SVGProps} from 'react';

export interface BellIconProps extends SVGProps<SVGSVGElement> {
  /** Width and height in px — icons are square. */
  size?: number;
  strokeWidth?: number;
}

/** Bell icon — 24×24 grid, stroke-based, inherits currentColor. */
export function BellIcon({size = 20, strokeWidth = 1.75, className, ...rest}: BellIconProps) {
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
      <path d="M18 9a6 6 0 10-12 0c0 6-2.5 7.5-2.5 7.5h17S18 15 18 9" />
      <path d="M10 20a2.2 2.2 0 004 0" />
    </svg>
  );
}
