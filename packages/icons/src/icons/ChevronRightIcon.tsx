import type {SVGProps} from 'react';

export interface ChevronRightIconProps extends SVGProps<SVGSVGElement> {
  /** Width and height in px — icons are square. */
  size?: number;
  strokeWidth?: number;
}

/** Chevron right icon — 24×24 grid, stroke-based, inherits currentColor. */
export function ChevronRightIcon({size = 20, strokeWidth = 1.75, className, ...rest}: ChevronRightIconProps) {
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
      <path d="M9 6l6 6-6 6" />
    </svg>
  );
}
