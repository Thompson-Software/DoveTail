import type {SVGProps} from 'react';

export interface PinIconProps extends SVGProps<SVGSVGElement> {
  /** Width and height in px — icons are square. */
  size?: number;
  strokeWidth?: number;
}

/** Pin icon — 24×24 grid, stroke-based, inherits currentColor. */
export function PinIcon({size = 20, strokeWidth = 1.75, className, ...rest}: PinIconProps) {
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
      <path d="M9 4h6l-1.2 6 2.7 2.7v2.1h-9v-2.1l2.7-2.7L9 4z" />
      <line x1="12" y1="14.8" x2="12" y2="20.5" />
    </svg>
  );
}
