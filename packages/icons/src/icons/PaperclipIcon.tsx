import type {SVGProps} from 'react';

export interface PaperclipIconProps extends SVGProps<SVGSVGElement> {
  /** Width and height in px — icons are square. */
  size?: number;
  strokeWidth?: number;
}

/** Paperclip icon — 24×24 grid, stroke-based, inherits currentColor. */
export function PaperclipIcon({size = 20, strokeWidth = 1.75, className, ...rest}: PaperclipIconProps) {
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
      <path d="M20 11.5l-8.5 8.5a5 5 0 01-7-7l8.5-8.5a3.5 3.5 0 015 5l-8.5 8.5a2 2 0 01-3-3l8-8.5" />
    </svg>
  );
}
