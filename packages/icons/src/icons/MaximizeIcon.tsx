import type {SVGProps} from 'react';

export interface MaximizeIconProps extends SVGProps<SVGSVGElement> {
  /** Width and height in px — icons are square. */
  size?: number;
  strokeWidth?: number;
}

/** Maximize icon — 24×24 grid, stroke-based, inherits currentColor. */
export function MaximizeIcon({size = 20, strokeWidth = 1.75, className, ...rest}: MaximizeIconProps) {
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
      <polyline points="14.5,3.8 20.2,3.8 20.2,9.5" />
      <polyline points="9.5,20.2 3.8,20.2 3.8,14.5" />
      <line x1="20.2" y1="3.8" x2="13.5" y2="10.5" />
      <line x1="3.8" y1="20.2" x2="10.5" y2="13.5" />
    </svg>
  );
}
