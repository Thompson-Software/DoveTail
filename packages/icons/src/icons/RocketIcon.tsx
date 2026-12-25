import type {SVGProps} from 'react';

export interface RocketIconProps extends SVGProps<SVGSVGElement> {
  /** Width and height in px — icons are square. */
  size?: number;
  strokeWidth?: number;
}

/** Rocket icon — 24×24 grid, stroke-based, inherits currentColor. */
export function RocketIcon({size = 20, strokeWidth = 1.75, className, ...rest}: RocketIconProps) {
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
      <path d="M12 2.6c2.6 2.3 3.9 5.4 3.9 8.9 0 1.6-.3 3-.8 4H8.9c-.5-1-.8-2.4-.8-4 0-3.5 1.3-6.6 3.9-8.9z" />
      <circle cx="12" cy="9.3" r="1.5" />
      <path d="M9 14.2l-4.3 4.6 4.5-.8" />
      <path d="M15 14.2l4.3 4.6-4.5-.8" />
      <line x1="10.6" y1="18.6" x2="10.2" y2="20.6" />
      <line x1="13.4" y1="18.6" x2="13.8" y2="20.6" />
    </svg>
  );
}
