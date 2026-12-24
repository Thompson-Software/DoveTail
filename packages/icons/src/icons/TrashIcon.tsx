import type {SVGProps} from 'react';

export interface TrashIconProps extends SVGProps<SVGSVGElement> {
  /** Width and height in px — icons are square. */
  size?: number;
  strokeWidth?: number;
}

/** Trash icon — 24×24 grid, stroke-based, inherits currentColor. */
export function TrashIcon({size = 20, strokeWidth = 1.75, className, ...rest}: TrashIconProps) {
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
      <path d="M4 7h16" />
      <path d="M9 7V5a1.5 1.5 0 011.5-1.5h3A1.5 1.5 0 0115 5v2" />
      <path d="M6.5 7l1 12.2A1.8 1.8 0 009.3 21h5.4a1.8 1.8 0 001.8-1.8l1-12.2" />
      <path d="M10 11v6" />
      <path d="M14 11v6" />
    </svg>
  );
}
