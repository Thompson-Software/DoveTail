import type {SVGProps} from 'react';

export interface MicIconProps extends SVGProps<SVGSVGElement> {
  /** Width and height in px — icons are square. */
  size?: number;
  strokeWidth?: number;
}

/** Mic icon — 24×24 grid, stroke-based, inherits currentColor. */
export function MicIcon({size = 20, strokeWidth = 1.75, className, ...rest}: MicIconProps) {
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
      <rect x="9" y="3" width="6" height="10.5" rx="3" />
      <path d="M5.5 11.5a6.5 6.5 0 0013 0" />
      <line x1="12" y1="18" x2="12" y2="21" />
    </svg>
  );
}
