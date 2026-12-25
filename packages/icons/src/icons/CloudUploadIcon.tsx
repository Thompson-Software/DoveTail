import type {SVGProps} from 'react';

export interface CloudUploadIconProps extends SVGProps<SVGSVGElement> {
  /** Width and height in px — icons are square. */
  size?: number;
  strokeWidth?: number;
}

/** CloudUpload icon — 24×24 grid, stroke-based, inherits currentColor. */
export function CloudUploadIcon({size = 20, strokeWidth = 1.75, className, ...rest}: CloudUploadIconProps) {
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
      <path d="M7 15.5a4.4 4.4 0 01-.6-8.7A5.8 5.8 0 0117.8 8a3.9 3.9 0 01-.8 7.7h-2" />
      <polyline points="9.5,15.3 12,12.8 14.5,15.3" />
      <line x1="12" y1="12.8" x2="12" y2="19.5" />
    </svg>
  );
}
