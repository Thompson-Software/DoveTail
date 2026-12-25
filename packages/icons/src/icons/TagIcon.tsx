import type {SVGProps} from 'react';

export interface TagIconProps extends SVGProps<SVGSVGElement> {
  /** Width and height in px — icons are square. */
  size?: number;
  strokeWidth?: number;
}

/** Tag icon — 24×24 grid, stroke-based, inherits currentColor. */
export function TagIcon({size = 20, strokeWidth = 1.75, className, ...rest}: TagIconProps) {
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
      <path d="M4 4h6l10 10-6 6L4 10V4z" />
      <circle cx="7.6" cy="7.6" r="1.1" fill="currentColor" stroke="none" />
    </svg>
  );
}
