import type {SVGProps} from 'react';

export interface GlobeIconProps extends SVGProps<SVGSVGElement> {
  /** Width and height in px — icons are square. */
  size?: number;
  strokeWidth?: number;
}

/** Globe icon — 24×24 grid, stroke-based, inherits currentColor. */
export function GlobeIcon({size = 20, strokeWidth = 1.75, className, ...rest}: GlobeIconProps) {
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
      <circle cx="12" cy="12" r="8.5" />
      <path d="M3.5 12h17" />
      <path d="M12 3.5c2.5 2.3 3.8 5.2 3.8 8.5s-1.3 6.2-3.8 8.5c-2.5-2.3-3.8-5.2-3.8-8.5s1.3-6.2 3.8-8.5z" />
    </svg>
  );
}
