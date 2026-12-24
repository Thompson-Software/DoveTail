import type {SVGProps} from 'react';

export interface PencilIconProps extends SVGProps<SVGSVGElement> {
  /** Width and height in px — icons are square. */
  size?: number;
  strokeWidth?: number;
}

/** Pencil icon — 24×24 grid, stroke-based, inherits currentColor. */
export function PencilIcon({size = 20, strokeWidth = 1.75, className, ...rest}: PencilIconProps) {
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
      <path d="M4 20l1-4L16.5 3.5a2.12 2.12 0 013 3L8 19l-4 1z" />
      <path d="M14.5 5.5l3 3" />
    </svg>
  );
}
