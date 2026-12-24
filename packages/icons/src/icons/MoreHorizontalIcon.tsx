import type {SVGProps} from 'react';

export interface MoreHorizontalIconProps extends SVGProps<SVGSVGElement> {
  /** Width and height in px — icons are square. */
  size?: number;
  strokeWidth?: number;
}

/** More horizontal icon — 24×24 grid, stroke-based, inherits currentColor. */
export function MoreHorizontalIcon({size = 20, strokeWidth = 1.75, className, ...rest}: MoreHorizontalIconProps) {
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
      <circle cx="5.5" cy="12" r="0.75" fill="currentColor" />
      <circle cx="12" cy="12" r="0.75" fill="currentColor" />
      <circle cx="18.5" cy="12" r="0.75" fill="currentColor" />
    </svg>
  );
}
