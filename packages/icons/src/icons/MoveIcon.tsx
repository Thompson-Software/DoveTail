import type {SVGProps} from 'react';

export interface MoveIconProps extends SVGProps<SVGSVGElement> {
  /** Width and height in px — icons are square. */
  size?: number;
  strokeWidth?: number;
}

/** Move icon — 24×24 grid, stroke-based, inherits currentColor. */
export function MoveIcon({size = 20, strokeWidth = 1.75, className, ...rest}: MoveIconProps) {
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
      <line x1="12" y1="3.5" x2="12" y2="20.5" />
      <line x1="3.5" y1="12" x2="20.5" y2="12" />
      <polyline points="9.5,6.2 12,3.7 14.5,6.2" />
      <polyline points="9.5,17.8 12,20.3 14.5,17.8" />
      <polyline points="6.2,9.5 3.7,12 6.2,14.5" />
      <polyline points="17.8,9.5 20.3,12 17.8,14.5" />
    </svg>
  );
}
