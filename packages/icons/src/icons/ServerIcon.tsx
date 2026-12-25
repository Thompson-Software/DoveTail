import type {SVGProps} from 'react';

export interface ServerIconProps extends SVGProps<SVGSVGElement> {
  /** Width and height in px — icons are square. */
  size?: number;
  strokeWidth?: number;
}

/** Server icon — 24×24 grid, stroke-based, inherits currentColor. */
export function ServerIcon({size = 20, strokeWidth = 1.75, className, ...rest}: ServerIconProps) {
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
      <rect x="3.5" y="4" width="17" height="6.5" rx="1.5" />
      <rect x="3.5" y="13.5" width="17" height="6.5" rx="1.5" />
      <line x1="6.8" y1="7.2" x2="6.9" y2="7.2" />
      <line x1="6.8" y1="16.7" x2="6.9" y2="16.7" />
    </svg>
  );
}
