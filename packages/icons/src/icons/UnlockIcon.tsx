import type {SVGProps} from 'react';

export interface UnlockIconProps extends SVGProps<SVGSVGElement> {
  /** Width and height in px — icons are square. */
  size?: number;
  strokeWidth?: number;
}

/** Unlock icon — 24×24 grid, stroke-based, inherits currentColor. */
export function UnlockIcon({size = 20, strokeWidth = 1.75, className, ...rest}: UnlockIconProps) {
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
      <rect x="5" y="10.5" width="14" height="10" rx="2" />
      <path d="M8 10.5V7.5a4 4 0 017.8-1.3" />
    </svg>
  );
}
