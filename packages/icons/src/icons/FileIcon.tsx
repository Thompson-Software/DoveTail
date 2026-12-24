import type {SVGProps} from 'react';

export interface FileIconProps extends SVGProps<SVGSVGElement> {
  /** Width and height in px — icons are square. */
  size?: number;
  strokeWidth?: number;
}

/** File icon — 24×24 grid, stroke-based, inherits currentColor. */
export function FileIcon({size = 20, strokeWidth = 1.75, className, ...rest}: FileIconProps) {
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
      <path d="M13 3H7a1.5 1.5 0 00-1.5 1.5v15A1.5 1.5 0 007 21h10a1.5 1.5 0 001.5-1.5V8.5L13 3z" />
      <path d="M13 3v5.5h5.5" />
    </svg>
  );
}
