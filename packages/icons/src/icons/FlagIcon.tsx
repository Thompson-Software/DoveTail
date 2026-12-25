import type {SVGProps} from 'react';

export interface FlagIconProps extends SVGProps<SVGSVGElement> {
  /** Width and height in px — icons are square. */
  size?: number;
  strokeWidth?: number;
}

/** Flag icon — 24×24 grid, stroke-based, inherits currentColor. */
export function FlagIcon({size = 20, strokeWidth = 1.75, className, ...rest}: FlagIconProps) {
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
      <line x1="5" y1="21" x2="5" y2="3.5" />
      <path d="M5 4.6c4-1.6 7 1.6 11 0v7.8c-4 1.6-7-1.6-11 0" />
    </svg>
  );
}
