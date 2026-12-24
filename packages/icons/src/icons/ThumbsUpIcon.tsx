import type {SVGProps} from 'react';

export interface ThumbsUpIconProps extends SVGProps<SVGSVGElement> {
  /** Width and height in px — icons are square. */
  size?: number;
  strokeWidth?: number;
}

/** Thumbs up icon — 24×24 grid, stroke-based, inherits currentColor. */
export function ThumbsUpIcon({size = 20, strokeWidth = 1.75, className, ...rest}: ThumbsUpIconProps) {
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
      <path d="M7 11v9H4.5A1.5 1.5 0 013 18.5v-6A1.5 1.5 0 014.5 11H7z" />
      <path d="M7 11l4-7.5c1.8 0 2.8 1.3 2.5 3L13 10h5.5a2 2 0 012 2.4l-1.2 5.4a2.5 2.5 0 01-2.4 2H7" />
    </svg>
  );
}
