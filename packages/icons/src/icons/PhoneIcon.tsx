import type {SVGProps} from 'react';

export interface PhoneIconProps extends SVGProps<SVGSVGElement> {
  /** Width and height in px — icons are square. */
  size?: number;
  strokeWidth?: number;
}

/** Phone icon — 24×24 grid, stroke-based, inherits currentColor. */
export function PhoneIcon({size = 20, strokeWidth = 1.75, className, ...rest}: PhoneIconProps) {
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
      <path d="M5.5 3.5h3l1.8 4.5-2.2 1.6a12.5 12.5 0 006.3 6.3l1.6-2.2 4.5 1.8v3a2 2 0 01-2.1 2A17.5 17.5 0 013.5 5.6a2 2 0 012-2.1z" />
    </svg>
  );
}
