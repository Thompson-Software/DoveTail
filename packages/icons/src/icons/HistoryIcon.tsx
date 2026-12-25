import type {SVGProps} from 'react';

export interface HistoryIconProps extends SVGProps<SVGSVGElement> {
  /** Width and height in px — icons are square. */
  size?: number;
  strokeWidth?: number;
}

/** History icon — 24×24 grid, stroke-based, inherits currentColor. */
export function HistoryIcon({size = 20, strokeWidth = 1.75, className, ...rest}: HistoryIconProps) {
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
      <path d="M5.35 8.65 A7.6 7.6 0 1 0 12 4.4" />
      <line x1="5.35" y1="8.65" x2="3.3" y2="8.1" />
      <line x1="5.35" y1="8.65" x2="5.9" y2="6.6" />
      <path d="M12 8v4.2l2.9 1.9" />
    </svg>
  );
}
