import type {SVGProps} from 'react';

export interface SlidersHorizontalIconProps extends SVGProps<SVGSVGElement> {
  /** Width and height in px — icons are square. */
  size?: number;
  strokeWidth?: number;
}

/** SlidersHorizontal icon — 24×24 grid, stroke-based, inherits currentColor. */
export function SlidersHorizontalIcon({size = 20, strokeWidth = 1.75, className, ...rest}: SlidersHorizontalIconProps) {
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
      <line x1="3.5" y1="6.5" x2="20.5" y2="6.5" />
      <circle cx="9" cy="6.5" r="2.2" />
      <line x1="3.5" y1="12" x2="20.5" y2="12" />
      <circle cx="15" cy="12" r="2.2" />
      <line x1="3.5" y1="17.5" x2="20.5" y2="17.5" />
      <circle cx="8" cy="17.5" r="2.2" />
    </svg>
  );
}
