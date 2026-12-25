import type {SVGProps} from 'react';

export interface GripHorizontalIconProps extends SVGProps<SVGSVGElement> {
  /** Width and height in px — icons are square. */
  size?: number;
  strokeWidth?: number;
}

/** GripHorizontal icon — 24×24 grid, stroke-based, inherits currentColor. */
export function GripHorizontalIcon({size = 20, strokeWidth = 1.75, className, ...rest}: GripHorizontalIconProps) {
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
      <circle cx="5.5" cy="9.3" r="1.15" fill="currentColor" stroke="none" />
      <circle cx="12" cy="9.3" r="1.15" fill="currentColor" stroke="none" />
      <circle cx="18.5" cy="9.3" r="1.15" fill="currentColor" stroke="none" />
      <circle cx="5.5" cy="14.7" r="1.15" fill="currentColor" stroke="none" />
      <circle cx="12" cy="14.7" r="1.15" fill="currentColor" stroke="none" />
      <circle cx="18.5" cy="14.7" r="1.15" fill="currentColor" stroke="none" />
    </svg>
  );
}
