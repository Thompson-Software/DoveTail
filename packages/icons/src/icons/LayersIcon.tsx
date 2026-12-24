import type {SVGProps} from 'react';

export interface LayersIconProps extends SVGProps<SVGSVGElement> {
  /** Width and height in px — icons are square. */
  size?: number;
  strokeWidth?: number;
}

/** Layers icon — 24×24 grid, stroke-based, inherits currentColor. */
export function LayersIcon({size = 20, strokeWidth = 1.75, className, ...rest}: LayersIconProps) {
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
      <path d="M12 3.5l9 4.8-9 4.8-9-4.8 9-4.8z" />
      <path d="M3.8 12.7L12 17l8.2-4.3" />
      <path d="M3.8 16.4L12 20.7l8.2-4.3" />
    </svg>
  );
}
