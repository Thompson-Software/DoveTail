import type {SVGProps} from 'react';

export interface DownloadIconProps extends SVGProps<SVGSVGElement> {
  /** Width and height in px — icons are square. */
  size?: number;
  strokeWidth?: number;
}

/** Download icon — 24×24 grid, stroke-based, inherits currentColor. */
export function DownloadIcon({size = 20, strokeWidth = 1.75, className, ...rest}: DownloadIconProps) {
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
      <path d="M12 4v12" />
      <path d="M6.5 10.5l5.5 5.5 5.5-5.5" />
      <path d="M4 16v3a1.5 1.5 0 001.5 1.5h13A1.5 1.5 0 0020 19v-3" />
    </svg>
  );
}
