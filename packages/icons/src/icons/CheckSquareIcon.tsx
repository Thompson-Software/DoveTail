import type {SVGProps} from 'react';

export interface CheckSquareIconProps extends SVGProps<SVGSVGElement> {
  /** Width and height in px — icons are square. */
  size?: number;
  strokeWidth?: number;
}

/** CheckSquare icon — 24×24 grid, stroke-based, inherits currentColor. */
export function CheckSquareIcon({size = 20, strokeWidth = 1.75, className, ...rest}: CheckSquareIconProps) {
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
      <polyline points="8.2,12.4 10.8,15 15.8,9.4" />
    </svg>
  );
}
