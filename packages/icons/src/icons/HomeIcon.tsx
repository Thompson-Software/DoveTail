import type {SVGProps} from 'react';

export interface HomeIconProps extends SVGProps<SVGSVGElement> {
  /** Width and height in px — icons are square. */
  size?: number;
  strokeWidth?: number;
}

/** Home icon — 24×24 grid, stroke-based, inherits currentColor. */
export function HomeIcon({size = 20, strokeWidth = 1.75, className, ...rest}: HomeIconProps) {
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
      <path d="M3.5 10.5L12 3l8.5 7.5" />
      <path d="M5.5 8.8V19A1.5 1.5 0 007 20.5h10a1.5 1.5 0 001.5-1.5V8.8" />
      <path d="M9.5 20.5v-6h5v6" />
    </svg>
  );
}
