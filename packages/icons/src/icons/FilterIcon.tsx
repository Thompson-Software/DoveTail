import type {SVGProps} from 'react';

export interface FilterIconProps extends SVGProps<SVGSVGElement> {
  /** Width and height in px — icons are square. */
  size?: number;
  strokeWidth?: number;
}

/** Filter icon — 24×24 grid, stroke-based, inherits currentColor. */
export function FilterIcon({size = 20, strokeWidth = 1.75, className, ...rest}: FilterIconProps) {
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
      <path d="M4 5h16l-6.5 7.5V19l-3 1.8v-8.3L4 5z" />
    </svg>
  );
}
