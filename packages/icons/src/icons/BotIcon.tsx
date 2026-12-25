import type {SVGProps} from 'react';

export interface BotIconProps extends SVGProps<SVGSVGElement> {
  /** Width and height in px — icons are square. */
  size?: number;
  strokeWidth?: number;
}

/** Bot icon — 24×24 grid, stroke-based, inherits currentColor. */
export function BotIcon({size = 20, strokeWidth = 1.75, className, ...rest}: BotIconProps) {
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
      <rect x="5" y="8.5" width="14" height="10" rx="2.2" />
      <line x1="12" y1="8.5" x2="12" y2="5" />
      <circle cx="12" cy="3.9" r="1" fill="currentColor" stroke="none" />
      <line x1="9.4" y1="12.6" x2="9.42" y2="12.6" />
      <line x1="14.6" y1="12.6" x2="14.62" y2="12.6" />
      <line x1="9.5" y1="15.8" x2="14.5" y2="15.8" />
      <line x1="5" y1="12.5" x2="3" y2="12.5" />
      <line x1="21" y1="12.5" x2="19" y2="12.5" />
    </svg>
  );
}
