import type {SVGProps} from 'react';

export interface HeartIconProps extends SVGProps<SVGSVGElement> {
  /** Width and height in px — icons are square. */
  size?: number;
  strokeWidth?: number;
}

/** Heart icon — 24×24 grid, stroke-based, inherits currentColor. */
export function HeartIcon({size = 20, strokeWidth = 1.75, className, ...rest}: HeartIconProps) {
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
      <path d="M12 20s-7.5-4.6-9.5-9.4C1.2 7.6 3.2 4.5 6.5 4.5c2 0 3.9 1.1 5.5 3.3 1.6-2.2 3.5-3.3 5.5-3.3 3.3 0 5.3 3.1 4 6.1C19.5 15.4 12 20 12 20z" />
    </svg>
  );
}
