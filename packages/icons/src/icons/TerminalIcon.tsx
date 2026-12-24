import type {SVGProps} from 'react';

export interface TerminalIconProps extends SVGProps<SVGSVGElement> {
  /** Width and height in px — icons are square. */
  size?: number;
  strokeWidth?: number;
}

/** Terminal icon — 24×24 grid, stroke-based, inherits currentColor. */
export function TerminalIcon({size = 20, strokeWidth = 1.75, className, ...rest}: TerminalIconProps) {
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
      <path d="M5 7l5 5-5 5" />
      <path d="M12.5 17.5H19" />
    </svg>
  );
}
