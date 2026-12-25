import type {SVGProps} from 'react';

export interface KeyIconProps extends SVGProps<SVGSVGElement> {
  /** Width and height in px — icons are square. */
  size?: number;
  strokeWidth?: number;
}

/** Key icon — 24×24 grid, stroke-based, inherits currentColor. */
export function KeyIcon({size = 20, strokeWidth = 1.75, className, ...rest}: KeyIconProps) {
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
      <circle cx="7.5" cy="15.8" r="4" />
      <line x1="10.5" y1="12.8" x2="20" y2="3.3" />
      <line x1="16.5" y1="6.8" x2="19" y2="9.3" />
      <line x1="13.8" y1="9.5" x2="15.6" y2="11.3" />
    </svg>
  );
}
