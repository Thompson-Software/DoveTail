import type {SVGProps} from 'react';

export interface MinimizeIconProps extends SVGProps<SVGSVGElement> {
  /** Width and height in px — icons are square. */
  size?: number;
  strokeWidth?: number;
}

/** Minimize icon — 24×24 grid, stroke-based, inherits currentColor. */
export function MinimizeIcon({size = 20, strokeWidth = 1.75, className, ...rest}: MinimizeIconProps) {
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
      <polyline points="3.8,14.5 9.5,14.5 9.5,20.2" />
      <polyline points="20.2,9.5 14.5,9.5 14.5,3.8" />
      <line x1="9.5" y1="14.5" x2="3.8" y2="20.2" />
      <line x1="14.5" y1="9.5" x2="20.2" y2="3.8" />
    </svg>
  );
}
