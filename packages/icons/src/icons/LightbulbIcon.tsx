import type {SVGProps} from 'react';

export interface LightbulbIconProps extends SVGProps<SVGSVGElement> {
  /** Width and height in px — icons are square. */
  size?: number;
  strokeWidth?: number;
}

/** Lightbulb icon — 24×24 grid, stroke-based, inherits currentColor. */
export function LightbulbIcon({size = 20, strokeWidth = 1.75, className, ...rest}: LightbulbIconProps) {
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
      <path d="M12 3a6.3 6.3 0 00-3.9 11.2c.8.7 1.3 1.5 1.4 2.4h5c.1-.9.6-1.7 1.4-2.4A6.3 6.3 0 0012 3z" />
      <line x1="9.8" y1="19.6" x2="14.2" y2="19.6" />
      <line x1="10.6" y1="22" x2="13.4" y2="22" />
    </svg>
  );
}
