import type {SVGProps} from 'react';

export interface TrendingDownIconProps extends SVGProps<SVGSVGElement> {
  /** Width and height in px — icons are square. */
  size?: number;
  strokeWidth?: number;
}

/** TrendingDown icon — 24×24 grid, stroke-based, inherits currentColor. */
export function TrendingDownIcon({size = 20, strokeWidth = 1.75, className, ...rest}: TrendingDownIconProps) {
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
      <polyline points="3,7.5 9,13.5 13,9.5 20.5,16.5" />
      <polyline points="15,16.5 20.5,16.5 20.5,11" />
    </svg>
  );
}
