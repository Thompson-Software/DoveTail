import type {SVGProps} from 'react';

export interface ArchiveIconProps extends SVGProps<SVGSVGElement> {
  /** Width and height in px — icons are square. */
  size?: number;
  strokeWidth?: number;
}

/** Archive icon — 24×24 grid, stroke-based, inherits currentColor. */
export function ArchiveIcon({size = 20, strokeWidth = 1.75, className, ...rest}: ArchiveIconProps) {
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
      <path d="M3.5 3.5h17v4.5h-17z" />
      <path d="M4.8 8h14.4v11a1.3 1.3 0 01-1.3 1.3H6.1a1.3 1.3 0 01-1.3-1.3V8" />
      <line x1="10" y1="12.3" x2="14" y2="12.3" />
    </svg>
  );
}
