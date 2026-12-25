import type {SVGProps} from 'react';

export interface TrendingUpIconProps extends SVGProps<SVGSVGElement> {
  /** Width and height in px — icons are square. */
  size?: number;
  strokeWidth?: number;
}

/** TrendingUp icon — 24×24 grid, stroke-based, inherits currentColor. */
export function TrendingUpIcon({size = 20, strokeWidth = 1.75, className, ...rest}: TrendingUpIconProps) {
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
      <polyline points="3,16.5 9,10.5 13,14.5 20.5,7.5" />
      <polyline points="15,7.5 20.5,7.5 20.5,13" />
    </svg>
  );
}
