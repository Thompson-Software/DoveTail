import type {SVGProps} from 'react';

export interface UndoIconProps extends SVGProps<SVGSVGElement> {
  /** Width and height in px — icons are square. */
  size?: number;
  strokeWidth?: number;
}

/** Undo icon — 24×24 grid, stroke-based, inherits currentColor. */
export function UndoIcon({size = 20, strokeWidth = 1.75, className, ...rest}: UndoIconProps) {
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
      <path d="M8.5 5.5L4.5 9.5l4 4" />
      <path d="M4.7 9.5h9.3a5.8 5.8 0 015.7 5.8v1.2" />
    </svg>
  );
}
