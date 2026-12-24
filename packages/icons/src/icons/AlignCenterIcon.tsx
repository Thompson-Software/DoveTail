import type {SVGProps} from 'react';

export interface AlignCenterIconProps extends SVGProps<SVGSVGElement> {
  /** Width and height in px — icons are square. */
  size?: number;
  strokeWidth?: number;
}

/** Align center icon — 24×24 grid, stroke-based, inherits currentColor. */
export function AlignCenterIcon({size = 20, strokeWidth = 1.75, className, ...rest}: AlignCenterIconProps) {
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
      <path d="M4 6h16" />
      <path d="M7 12h10" />
      <path d="M5.5 18h13" />
    </svg>
  );
}
