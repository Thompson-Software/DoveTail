import type {SVGProps} from 'react';

export interface GitPullRequestIconProps extends SVGProps<SVGSVGElement> {
  /** Width and height in px — icons are square. */
  size?: number;
  strokeWidth?: number;
}

/** GitPullRequest icon — 24×24 grid, stroke-based, inherits currentColor. */
export function GitPullRequestIcon({size = 20, strokeWidth = 1.75, className, ...rest}: GitPullRequestIconProps) {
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
      <circle cx="6.5" cy="6.5" r="2.4" />
      <circle cx="17.5" cy="17.5" r="2.4" />
      <line x1="6.5" y1="9" x2="6.5" y2="21" />
      <path d="M17.5 15V9.5a2.6 2.6 0 00-2.6-2.6h-3" />
    </svg>
  );
}
