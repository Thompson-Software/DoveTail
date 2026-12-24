import type {SVGProps} from 'react';

export interface AlertTriangleIconProps extends SVGProps<SVGSVGElement> {
  /** Width and height in px — icons are square. */
  size?: number;
  strokeWidth?: number;
}

/** Alert triangle icon — 24×24 grid, stroke-based, inherits currentColor. */
export function AlertTriangleIcon({size = 20, strokeWidth = 1.75, className, ...rest}: AlertTriangleIconProps) {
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
      <path d="M12 4L2.8 19.5h18.4L12 4z" />
      <path d="M12 9.5v4" />
      <path d="M12 16.8v0.1" />
    </svg>
  );
}
