import type {SVGProps} from 'react';

export interface BarChartIconProps extends SVGProps<SVGSVGElement> {
  /** Width and height in px — icons are square. */
  size?: number;
  strokeWidth?: number;
}

/** Bar chart icon — 24×24 grid, stroke-based, inherits currentColor. */
export function BarChartIcon({size = 20, strokeWidth = 1.75, className, ...rest}: BarChartIconProps) {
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
      <path d="M4 20h16" />
      <path d="M7 16v-5" />
      <path d="M12 16V6" />
      <path d="M17 16v-8" />
    </svg>
  );
}
