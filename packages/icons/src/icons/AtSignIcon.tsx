import type {SVGProps} from 'react';

export interface AtSignIconProps extends SVGProps<SVGSVGElement> {
  /** Width and height in px — icons are square. */
  size?: number;
  strokeWidth?: number;
}

/** AtSign icon — 24×24 grid, stroke-based, inherits currentColor. */
export function AtSignIcon({size = 20, strokeWidth = 1.75, className, ...rest}: AtSignIconProps) {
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
      <circle cx="12" cy="12" r="3.8" />
      <path d="M15.8 8.2v5.3a2.5 2.5 0 005 0V12a8.8 8.8 0 10-3.5 7" />
    </svg>
  );
}
