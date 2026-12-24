import type {SVGProps} from 'react';

export interface UploadIconProps extends SVGProps<SVGSVGElement> {
  /** Width and height in px — icons are square. */
  size?: number;
  strokeWidth?: number;
}

/** Upload icon — 24×24 grid, stroke-based, inherits currentColor. */
export function UploadIcon({size = 20, strokeWidth = 1.75, className, ...rest}: UploadIconProps) {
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
      <path d="M12 16V4" />
      <path d="M6.5 9.5L12 4l5.5 5.5" />
      <path d="M4 16v3a1.5 1.5 0 001.5 1.5h13A1.5 1.5 0 0020 19v-3" />
    </svg>
  );
}
