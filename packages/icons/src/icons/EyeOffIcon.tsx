import type {SVGProps} from 'react';

export interface EyeOffIconProps extends SVGProps<SVGSVGElement> {
  /** Width and height in px — icons are square. */
  size?: number;
  strokeWidth?: number;
}

/** Eye off icon — 24×24 grid, stroke-based, inherits currentColor. */
export function EyeOffIcon({size = 20, strokeWidth = 1.75, className, ...rest}: EyeOffIconProps) {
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
      <path d="M4 4l16 16" />
      <path d="M10.6 6.1A9.8 9.8 0 0112 5.5c6 0 9.5 6.5 9.5 6.5a17.6 17.6 0 01-2.9 3.7M6.6 8.4A16.9 16.9 0 002.5 12S6 18.5 12 18.5c1 0 1.9-.2 2.8-.5" />
      <path d="M9.9 9.9a3 3 0 004.2 4.2" />
    </svg>
  );
}
