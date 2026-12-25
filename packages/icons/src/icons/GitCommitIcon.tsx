import type {SVGProps} from 'react';

export interface GitCommitIconProps extends SVGProps<SVGSVGElement> {
  /** Width and height in px — icons are square. */
  size?: number;
  strokeWidth?: number;
}

/** GitCommit icon — 24×24 grid, stroke-based, inherits currentColor. */
export function GitCommitIcon({size = 20, strokeWidth = 1.75, className, ...rest}: GitCommitIconProps) {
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
      <circle cx="12" cy="12" r="3.2" />
      <line x1="2.8" y1="12" x2="8.5" y2="12" />
      <line x1="15.5" y1="12" x2="21.2" y2="12" />
    </svg>
  );
}
