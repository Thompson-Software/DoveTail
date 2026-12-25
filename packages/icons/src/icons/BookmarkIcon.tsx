import type {SVGProps} from 'react';

export interface BookmarkIconProps extends SVGProps<SVGSVGElement> {
  /** Width and height in px — icons are square. */
  size?: number;
  strokeWidth?: number;
}

/** Bookmark icon — 24×24 grid, stroke-based, inherits currentColor. */
export function BookmarkIcon({size = 20, strokeWidth = 1.75, className, ...rest}: BookmarkIconProps) {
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
      <path d="M6.8 3.5h10.4c.7 0 1.3.6 1.3 1.3V21l-6.5-4.7L5.5 21V4.8c0-.7.6-1.3 1.3-1.3z" />
    </svg>
  );
}
