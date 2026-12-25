import type {SVGProps} from 'react';

export interface PaletteIconProps extends SVGProps<SVGSVGElement> {
  /** Width and height in px — icons are square. */
  size?: number;
  strokeWidth?: number;
}

/** Palette icon — 24×24 grid, stroke-based, inherits currentColor. */
export function PaletteIcon({size = 20, strokeWidth = 1.75, className, ...rest}: PaletteIconProps) {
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
      <path d="M12 3.2a8.8 8.8 0 100 17.6c1.4 0 2-1 1.5-2.2-.6-1.4.3-2.6 1.8-2.6h1.6a3.6 3.6 0 003.6-3.6c0-5-4.5-9.2-8.5-9.2z" />
      <circle cx="7.6" cy="10.2" r="1.1" fill="currentColor" stroke="none" />
      <circle cx="11" cy="7.4" r="1.1" fill="currentColor" stroke="none" />
      <circle cx="15.2" cy="8.6" r="1.1" fill="currentColor" stroke="none" />
      <circle cx="6.9" cy="14.3" r="1.1" fill="currentColor" stroke="none" />
    </svg>
  );
}
