import type {SVGProps} from 'react';

export interface BellRingIconProps extends SVGProps<SVGSVGElement> {
  /** Width and height in px — icons are square. */
  size?: number;
  strokeWidth?: number;
}

/** BellRing icon — 24×24 grid, stroke-based, inherits currentColor. */
export function BellRingIcon({size = 20, strokeWidth = 1.75, className, ...rest}: BellRingIconProps) {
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
      <path d="M18.3 9.3a6.3 6.3 0 10-12.6 0c0 5.2-2.2 6.4-2.2 6.4h17s-2.2-1.2-2.2-6.4" />
      <path d="M10.4 19.5a1.9 1.9 0 003.2 0" />
      <path d="M20.9 5.6a9.5 9.5 0 00-1.6-2.5" />
      <path d="M3.1 5.6a9.5 9.5 0 011.6-2.5" />
    </svg>
  );
}
