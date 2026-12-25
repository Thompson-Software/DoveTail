import type {SVGProps} from 'react';

export interface MapPinIconProps extends SVGProps<SVGSVGElement> {
  /** Width and height in px — icons are square. */
  size?: number;
  strokeWidth?: number;
}

/** MapPin icon — 24×24 grid, stroke-based, inherits currentColor. */
export function MapPinIcon({size = 20, strokeWidth = 1.75, className, ...rest}: MapPinIconProps) {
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
      <path d="M12 21.5s-6.8-6-6.8-11a6.8 6.8 0 0113.6 0c0 5-6.8 11-6.8 11z" />
      <circle cx="12" cy="10.3" r="2.5" />
    </svg>
  );
}
