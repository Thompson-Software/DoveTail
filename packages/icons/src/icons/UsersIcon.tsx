import type {SVGProps} from 'react';

export interface UsersIconProps extends SVGProps<SVGSVGElement> {
  /** Width and height in px — icons are square. */
  size?: number;
  strokeWidth?: number;
}

/** Users icon — 24×24 grid, stroke-based, inherits currentColor. */
export function UsersIcon({size = 20, strokeWidth = 1.75, className, ...rest}: UsersIconProps) {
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
      <circle cx="9.5" cy="8" r="3.5" />
      <path d="M3 20a6.5 6.5 0 0113 0" />
      <path d="M15.5 5a3.5 3.5 0 010 6.8" />
      <path d="M17.5 14.2a6.5 6.5 0 013.5 5.8" />
    </svg>
  );
}
