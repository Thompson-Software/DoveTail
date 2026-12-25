import type {SVGProps} from 'react';

export interface ArrowUpDownIconProps extends SVGProps<SVGSVGElement> {
  /** Width and height in px — icons are square. */
  size?: number;
  strokeWidth?: number;
}

/** ArrowUpDown icon — 24×24 grid, stroke-based, inherits currentColor. */
export function ArrowUpDownIcon({size = 20, strokeWidth = 1.75, className, ...rest}: ArrowUpDownIconProps) {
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
      <line x1="8" y1="4.5" x2="8" y2="19.5" />
      <polyline points="4.8,8 8,4.8 11.2,8" />
      <line x1="16" y1="4.5" x2="16" y2="19.5" />
      <polyline points="12.8,16 16,19.2 19.2,16" />
    </svg>
  );
}
