import type {SVGProps} from 'react';

export interface HelpCircleIconProps extends SVGProps<SVGSVGElement> {
  /** Width and height in px — icons are square. */
  size?: number;
  strokeWidth?: number;
}

/** HelpCircle icon — 24×24 grid, stroke-based, inherits currentColor. */
export function HelpCircleIcon({size = 20, strokeWidth = 1.75, className, ...rest}: HelpCircleIconProps) {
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
      <circle cx="12" cy="12" r="8.8" />
      <path d="M9.6 9.4a2.6 2.6 0 015.1.5c0 1.7-2.7 2.2-2.7 3.6" />
      <line x1="12" y1="16.8" x2="12.02" y2="16.8" />
    </svg>
  );
}
