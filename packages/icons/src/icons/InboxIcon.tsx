import type {SVGProps} from 'react';

export interface InboxIconProps extends SVGProps<SVGSVGElement> {
  /** Width and height in px — icons are square. */
  size?: number;
  strokeWidth?: number;
}

/** Inbox icon — 24×24 grid, stroke-based, inherits currentColor. */
export function InboxIcon({size = 20, strokeWidth = 1.75, className, ...rest}: InboxIconProps) {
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
      <path d="M21 13.5v4.5a2 2 0 01-2 2H5a2 2 0 01-2-2v-4.5" />
      <path d="M3 13.5L5.6 5.2A2 2 0 017.5 3.8h9a2 2 0 011.9 1.4L21 13.5h-5a4 4 0 01-8 0H3z" />
    </svg>
  );
}
