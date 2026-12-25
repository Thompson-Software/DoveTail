import type {SVGProps} from 'react';

export interface WrenchIconProps extends SVGProps<SVGSVGElement> {
  /** Width and height in px — icons are square. */
  size?: number;
  strokeWidth?: number;
}

/** Wrench icon — 24×24 grid, stroke-based, inherits currentColor. */
export function WrenchIcon({size = 20, strokeWidth = 1.75, className, ...rest}: WrenchIconProps) {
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
      <path d="M14.8 6.3a4.3 4.3 0 015.9-4l-3.3 3.3 1.6 1.6 3.3-3.3a4.3 4.3 0 01-5.6 5.7L7.4 19a1.9 1.9 0 01-2.7-2.7l9.4-9.4a4.3 4.3 0 01.7-.6z" />
    </svg>
  );
}
