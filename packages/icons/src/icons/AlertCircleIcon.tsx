import type {SVGProps} from 'react';

export interface AlertCircleIconProps extends SVGProps<SVGSVGElement> {
  /** Width and height in px — icons are square. */
  size?: number;
  strokeWidth?: number;
}

/** AlertCircle icon — 24×24 grid, stroke-based, inherits currentColor. */
export function AlertCircleIcon({size = 20, strokeWidth = 1.75, className, ...rest}: AlertCircleIconProps) {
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
      <line x1="12" y1="7.5" x2="12" y2="13" />
      <line x1="12" y1="16.5" x2="12.02" y2="16.5" />
    </svg>
  );
}
