import type {SVGProps} from 'react';

export interface CameraIconProps extends SVGProps<SVGSVGElement> {
  /** Width and height in px — icons are square. */
  size?: number;
  strokeWidth?: number;
}

/** Camera icon — 24×24 grid, stroke-based, inherits currentColor. */
export function CameraIcon({size = 20, strokeWidth = 1.75, className, ...rest}: CameraIconProps) {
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
      <path d="M3.5 8a1.6 1.6 0 011.6-1.6h2.3l1.5-2.3h6.2l1.5 2.3h2.3a1.6 1.6 0 011.6 1.6v10.4a1.6 1.6 0 01-1.6 1.6H5.1a1.6 1.6 0 01-1.6-1.6V8z" />
      <circle cx="12" cy="12.8" r="3.4" />
    </svg>
  );
}
