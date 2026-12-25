import type {SVGProps} from 'react';

export interface FolderOpenIconProps extends SVGProps<SVGSVGElement> {
  /** Width and height in px — icons are square. */
  size?: number;
  strokeWidth?: number;
}

/** FolderOpen icon — 24×24 grid, stroke-based, inherits currentColor. */
export function FolderOpenIcon({size = 20, strokeWidth = 1.75, className, ...rest}: FolderOpenIconProps) {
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
      <path d="M4.5 5.5h5l2 2.5h8a1.3 1.3 0 011.3 1.4l-1.5 8.5a1.5 1.5 0 01-1.5 1.3H5.4a1.5 1.5 0 01-1.5-1.3L3 6.8a1.3 1.3 0 011.5-1.3z" />
    </svg>
  );
}
