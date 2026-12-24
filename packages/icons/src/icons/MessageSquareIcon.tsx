import type {SVGProps} from 'react';

export interface MessageSquareIconProps extends SVGProps<SVGSVGElement> {
  /** Width and height in px — icons are square. */
  size?: number;
  strokeWidth?: number;
}

/** Message square icon — 24×24 grid, stroke-based, inherits currentColor. */
export function MessageSquareIcon({size = 20, strokeWidth = 1.75, className, ...rest}: MessageSquareIconProps) {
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
      <path d="M21 14.5a2.5 2.5 0 01-2.5 2.5H8l-4.5 4v-15A2.5 2.5 0 016 3.5h12.5A2.5 2.5 0 0121 6v8.5z" />
    </svg>
  );
}
