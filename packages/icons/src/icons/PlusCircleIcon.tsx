import type {SVGProps} from 'react';

export interface PlusCircleIconProps extends SVGProps<SVGSVGElement> {
  /** Width and height in px — icons are square. */
  size?: number;
  strokeWidth?: number;
}

/** PlusCircle icon — 24×24 grid, stroke-based, inherits currentColor. */
export function PlusCircleIcon({size = 20, strokeWidth = 1.75, className, ...rest}: PlusCircleIconProps) {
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
      <circle cx="12" cy="12" r="8.8" />
      <line x1="12" y1="8.3" x2="12" y2="15.7" />
      <line x1="8.3" y1="12" x2="15.7" y2="12" />
    </svg>
  );
}
