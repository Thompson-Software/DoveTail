import type {SVGProps} from 'react';

export interface ActivityIconProps extends SVGProps<SVGSVGElement> {
  /** Width and height in px — icons are square. */
  size?: number;
  strokeWidth?: number;
}

/** Activity icon — 24×24 grid, stroke-based, inherits currentColor. */
export function ActivityIcon({size = 20, strokeWidth = 1.75, className, ...rest}: ActivityIconProps) {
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
      <polyline points="3,12 7,12 10,19.5 14,4.5 17,12 21,12" />
    </svg>
  );
}
