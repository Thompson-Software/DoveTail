import type {SVGProps} from 'react';

export interface CloudIconProps extends SVGProps<SVGSVGElement> {
  /** Width and height in px — icons are square. */
  size?: number;
  strokeWidth?: number;
}

/** Cloud icon — 24×24 grid, stroke-based, inherits currentColor. */
export function CloudIcon({size = 20, strokeWidth = 1.75, className, ...rest}: CloudIconProps) {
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
      <path d="M7 18.5a4.8 4.8 0 01-.6-9.5A6.2 6.2 0 0118.3 10a4.3 4.3 0 01-.8 8.5H7z" />
    </svg>
  );
}
