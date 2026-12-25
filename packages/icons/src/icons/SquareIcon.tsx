import type {SVGProps} from 'react';

export interface SquareIconProps extends SVGProps<SVGSVGElement> {
  /** Width and height in px — icons are square. */
  size?: number;
  strokeWidth?: number;
}

/** Square icon — 24×24 grid, stroke-based, inherits currentColor. */
export function SquareIcon({size = 20, strokeWidth = 1.75, className, ...rest}: SquareIconProps) {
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
      <rect x="4" y="4" width="16" height="16" rx="2.5" />
    </svg>
  );
}
