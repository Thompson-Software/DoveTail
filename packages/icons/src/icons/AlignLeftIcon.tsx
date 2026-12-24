import type {SVGProps} from 'react';

export interface AlignLeftIconProps extends SVGProps<SVGSVGElement> {
  /** Width and height in px — icons are square. */
  size?: number;
  strokeWidth?: number;
}

/** Align left icon — 24×24 grid, stroke-based, inherits currentColor. */
export function AlignLeftIcon({size = 20, strokeWidth = 1.75, className, ...rest}: AlignLeftIconProps) {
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
      <path d="M4 12h10" />
      <path d="M4 18h13" />
    </svg>
  );
}
