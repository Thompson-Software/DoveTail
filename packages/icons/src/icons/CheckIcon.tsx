import type {SVGProps} from 'react';

export interface CheckIconProps extends SVGProps<SVGSVGElement> {
  /** Width and height in px — icons are square. */
  size?: number;
  strokeWidth?: number;
}

/** Check icon — 24×24 grid, stroke-based, inherits currentColor. */
export function CheckIcon({size = 20, strokeWidth = 1.75, className, ...rest}: CheckIconProps) {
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
      <path d="M4.5 12.5l5 5L19.5 7" />
    </svg>
  );
}
