import type {SVGProps} from 'react';

export interface ListIconProps extends SVGProps<SVGSVGElement> {
  /** Width and height in px — icons are square. */
  size?: number;
  strokeWidth?: number;
}

/** List icon — 24×24 grid, stroke-based, inherits currentColor. */
export function ListIcon({size = 20, strokeWidth = 1.75, className, ...rest}: ListIconProps) {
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
      <path d="M9 6h11" />
      <path d="M9 12h11" />
      <path d="M9 18h11" />
      <circle cx="4.75" cy="6" r="0.5" fill="currentColor" />
      <circle cx="4.75" cy="12" r="0.5" fill="currentColor" />
      <circle cx="4.75" cy="18" r="0.5" fill="currentColor" />
    </svg>
  );
}
