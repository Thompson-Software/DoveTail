import type {SVGProps} from 'react';

export interface RefreshCwIconProps extends SVGProps<SVGSVGElement> {
  /** Width and height in px — icons are square. */
  size?: number;
  strokeWidth?: number;
}

/** Refresh icon — 24×24 grid, stroke-based, inherits currentColor. */
export function RefreshCwIcon({size = 20, strokeWidth = 1.75, className, ...rest}: RefreshCwIconProps) {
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
      <path d="M4.96 10.50 A7.2 7.2 0 0 1 18.53 8.96" />
      <path d="M18.53 8.96 L14.71 6.76" />
      <path d="M18.53 8.96 L19.29 4.62" />
      <path d="M19.04 13.50 A7.2 7.2 0 0 1 5.47 15.04" />
      <path d="M5.47 15.04 L9.29 17.24" />
      <path d="M5.47 15.04 L4.71 19.38" />
    </svg>
  );
}
