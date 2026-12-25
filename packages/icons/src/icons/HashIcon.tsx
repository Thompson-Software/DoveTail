import type {SVGProps} from 'react';

export interface HashIconProps extends SVGProps<SVGSVGElement> {
  /** Width and height in px — icons are square. */
  size?: number;
  strokeWidth?: number;
}

/** Hash icon — 24×24 grid, stroke-based, inherits currentColor. */
export function HashIcon({size = 20, strokeWidth = 1.75, className, ...rest}: HashIconProps) {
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
      <line x1="9.5" y1="3.5" x2="7.5" y2="20.5" />
      <line x1="16.5" y1="3.5" x2="14.5" y2="20.5" />
      <line x1="4.5" y1="9" x2="20" y2="9" />
      <line x1="4" y1="15" x2="19.5" y2="15" />
    </svg>
  );
}
