import type {SVGProps} from 'react';

export interface RedoIconProps extends SVGProps<SVGSVGElement> {
  /** Width and height in px — icons are square. */
  size?: number;
  strokeWidth?: number;
}

/** Redo icon — 24×24 grid, stroke-based, inherits currentColor. */
export function RedoIcon({size = 20, strokeWidth = 1.75, className, ...rest}: RedoIconProps) {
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
      <path d="M15.5 5.5l4 4-4 4" />
      <path d="M19.3 9.5h-9.3a5.8 5.8 0 00-5.7 5.8v1.2" />
    </svg>
  );
}
