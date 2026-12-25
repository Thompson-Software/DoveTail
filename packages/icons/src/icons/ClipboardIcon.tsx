import type {SVGProps} from 'react';

export interface ClipboardIconProps extends SVGProps<SVGSVGElement> {
  /** Width and height in px — icons are square. */
  size?: number;
  strokeWidth?: number;
}

/** Clipboard icon — 24×24 grid, stroke-based, inherits currentColor. */
export function ClipboardIcon({size = 20, strokeWidth = 1.75, className, ...rest}: ClipboardIconProps) {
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
      <path d="M9.5 4.5H7a2 2 0 00-2 2v13a2 2 0 002 2h10a2 2 0 002-2v-13a2 2 0 00-2-2h-2.5" />
      <rect x="9" y="2.8" width="6" height="3.6" rx="1.2" />
    </svg>
  );
}
