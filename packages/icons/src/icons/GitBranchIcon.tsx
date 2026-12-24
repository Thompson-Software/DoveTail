import type {SVGProps} from 'react';

export interface GitBranchIconProps extends SVGProps<SVGSVGElement> {
  /** Width and height in px — icons are square. */
  size?: number;
  strokeWidth?: number;
}

/** Git branch icon — 24×24 grid, stroke-based, inherits currentColor. */
export function GitBranchIcon({size = 20, strokeWidth = 1.75, className, ...rest}: GitBranchIconProps) {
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
      <circle cx="6.5" cy="6" r="2.5" />
      <circle cx="6.5" cy="18" r="2.5" />
      <circle cx="17.5" cy="8" r="2.5" />
      <path d="M6.5 8.5v7" />
      <path d="M17.5 10.5c0 4-4.5 4-8 4.8" />
    </svg>
  );
}
