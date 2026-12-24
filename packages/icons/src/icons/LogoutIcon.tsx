import type {SVGProps} from 'react';

export interface LogoutIconProps extends SVGProps<SVGSVGElement> {
  /** Width and height in px — icons are square. */
  size?: number;
  strokeWidth?: number;
}

/** Log out icon — 24×24 grid, stroke-based, inherits currentColor. */
export function LogoutIcon({size = 20, strokeWidth = 1.75, className, ...rest}: LogoutIconProps) {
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
      <path d="M14 4H6.5A1.5 1.5 0 005 5.5v13A1.5 1.5 0 006.5 20H14" />
      <path d="M10 12h10" />
      <path d="M16 8l4 4-4 4" />
    </svg>
  );
}
