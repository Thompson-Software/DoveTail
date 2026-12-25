import type {SVGProps} from 'react';

export interface CodeIconProps extends SVGProps<SVGSVGElement> {
  /** Width and height in px — icons are square. */
  size?: number;
  strokeWidth?: number;
}

/** Code icon — 24×24 grid, stroke-based, inherits currentColor. */
export function CodeIcon({size = 20, strokeWidth = 1.75, className, ...rest}: CodeIconProps) {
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
      <polyline points="8.5,7 3.5,12 8.5,17" />
      <polyline points="15.5,7 20.5,12 15.5,17" />
      <line x1="13.6" y1="4.5" x2="10.4" y2="19.5" />
    </svg>
  );
}
