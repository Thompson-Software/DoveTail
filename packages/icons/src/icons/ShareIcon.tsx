import type {SVGProps} from 'react';

export interface ShareIconProps extends SVGProps<SVGSVGElement> {
  /** Width and height in px — icons are square. */
  size?: number;
  strokeWidth?: number;
}

/** Share icon — 24×24 grid, stroke-based, inherits currentColor. */
export function ShareIcon({size = 20, strokeWidth = 1.75, className, ...rest}: ShareIconProps) {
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
      <circle cx="6" cy="12" r="2.5" />
      <circle cx="17.5" cy="5.5" r="2.5" />
      <circle cx="17.5" cy="18.5" r="2.5" />
      <path d="M8.3 10.8l6.9-4" />
      <path d="M8.3 13.2l6.9 4" />
    </svg>
  );
}
