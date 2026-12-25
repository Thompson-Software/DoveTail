import type {SVGProps} from 'react';

export interface RefreshCcwIconProps extends SVGProps<SVGSVGElement> {
  /** Width and height in px — icons are square. */
  size?: number;
  strokeWidth?: number;
}

/** RefreshCcw icon — 24×24 grid, stroke-based, inherits currentColor. */
export function RefreshCcwIcon({size = 20, strokeWidth = 1.75, className, ...rest}: RefreshCcwIconProps) {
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
      <path d="M 19.04 10.50 A 7.2 7.2 0 0 0 5.47 8.96" />
      <path d="M 5.47 8.96 L 9.29 6.76" />
      <path d="M 5.47 8.96 L 4.71 4.62" />
      <path d="M 4.96 13.50 A 7.2 7.2 0 0 0 18.53 15.04" />
      <path d="M 18.53 15.04 L 14.71 17.24" />
      <path d="M 18.53 15.04 L 19.29 19.38" />
    </svg>
  );
}
