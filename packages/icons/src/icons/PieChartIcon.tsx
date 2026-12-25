import type {SVGProps} from 'react';

export interface PieChartIconProps extends SVGProps<SVGSVGElement> {
  /** Width and height in px — icons are square. */
  size?: number;
  strokeWidth?: number;
}

/** PieChart icon — 24×24 grid, stroke-based, inherits currentColor. */
export function PieChartIcon({size = 20, strokeWidth = 1.75, className, ...rest}: PieChartIconProps) {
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
      <path d="M21 12.5A9 9 0 1111.5 3v9.5H21z" />
      <path d="M15 2.7A9 9 0 0121.3 9H15V2.7z" />
    </svg>
  );
}
