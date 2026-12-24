import type {SVGProps} from 'react';

export interface ShieldIconProps extends SVGProps<SVGSVGElement> {
  /** Width and height in px — icons are square. */
  size?: number;
  strokeWidth?: number;
}

/** Shield icon — 24×24 grid, stroke-based, inherits currentColor. */
export function ShieldIcon({size = 20, strokeWidth = 1.75, className, ...rest}: ShieldIconProps) {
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
      <path d="M12 2.8l7.5 2.8v6c0 4.8-3.2 7.9-7.5 9.6-4.3-1.7-7.5-4.8-7.5-9.6v-6L12 2.8z" />
      <path d="M9 11.8l2.2 2.2 3.8-4" />
    </svg>
  );
}
