import type {SVGProps} from 'react';

export interface DatabaseIconProps extends SVGProps<SVGSVGElement> {
  /** Width and height in px — icons are square. */
  size?: number;
  strokeWidth?: number;
}

/** Database icon — 24×24 grid, stroke-based, inherits currentColor. */
export function DatabaseIcon({size = 20, strokeWidth = 1.75, className, ...rest}: DatabaseIconProps) {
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
      <ellipse cx="12" cy="5.5" rx="8" ry="2.8" />
      <path d="M4 5.5v13c0 1.6 3.6 2.8 8 2.8s8-1.2 8-2.8v-13" />
      <path d="M4 12c0 1.6 3.6 2.8 8 2.8s8-1.2 8-2.8" />
    </svg>
  );
}
