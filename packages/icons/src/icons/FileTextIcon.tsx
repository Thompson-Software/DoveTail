import type {SVGProps} from 'react';

export interface FileTextIconProps extends SVGProps<SVGSVGElement> {
  /** Width and height in px — icons are square. */
  size?: number;
  strokeWidth?: number;
}

/** FileText icon — 24×24 grid, stroke-based, inherits currentColor. */
export function FileTextIcon({size = 20, strokeWidth = 1.75, className, ...rest}: FileTextIconProps) {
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
      <path d="M13.5 3H7a1.6 1.6 0 00-1.6 1.6v14.8A1.6 1.6 0 007 21h10a1.6 1.6 0 001.6-1.6V7.5L13.5 3z" />
      <polyline points="13.2,3.3 13.2,7.8 17.7,7.8" />
      <line x1="9" y1="12.5" x2="15" y2="12.5" />
      <line x1="9" y1="15.8" x2="13.5" y2="15.8" />
    </svg>
  );
}
