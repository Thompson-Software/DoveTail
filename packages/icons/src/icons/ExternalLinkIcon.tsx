import type {SVGProps} from 'react';

export interface ExternalLinkIconProps extends SVGProps<SVGSVGElement> {
  /** Width and height in px — icons are square. */
  size?: number;
  strokeWidth?: number;
}

/** External link icon — 24×24 grid, stroke-based, inherits currentColor. */
export function ExternalLinkIcon({size = 20, strokeWidth = 1.75, className, ...rest}: ExternalLinkIconProps) {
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
      <path d="M14 4h6v6" />
      <path d="M20 4L11 13" />
      <path d="M19 13.5V19a1.5 1.5 0 01-1.5 1.5h-12A1.5 1.5 0 014 19V6.5A1.5 1.5 0 015.5 5h5.5" />
    </svg>
  );
}
