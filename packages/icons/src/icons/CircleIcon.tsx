import type {SVGProps} from 'react';

export interface CircleIconProps extends SVGProps<SVGSVGElement> {
  /** Width and height in px — icons are square. */
  size?: number;
  strokeWidth?: number;
}

/** CircleIcon icon — 24×24 grid, stroke-based, inherits currentColor. */
export function CircleIcon({size = 20, strokeWidth = 1.75, className, ...rest}: CircleIconProps) {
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
      <circle cx="12" cy="12" r="8.8" />
    </svg>
  );
}
