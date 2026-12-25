import type {SVGProps} from 'react';

export interface ChevronsUpDownIconProps extends SVGProps<SVGSVGElement> {
  /** Width and height in px — icons are square. */
  size?: number;
  strokeWidth?: number;
}

/** ChevronsUpDown icon — 24×24 grid, stroke-based, inherits currentColor. */
export function ChevronsUpDownIcon({size = 20, strokeWidth = 1.75, className, ...rest}: ChevronsUpDownIconProps) {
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
      <polyline points="7.5,9.3 12,4.8 16.5,9.3" />
      <polyline points="7.5,14.7 12,19.2 16.5,14.7" />
    </svg>
  );
}
