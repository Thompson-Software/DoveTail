import type {SVGProps} from 'react';

export interface GripVerticalIconProps extends SVGProps<SVGSVGElement> {
  /** Width and height in px — icons are square. */
  size?: number;
  strokeWidth?: number;
}

/** GripVertical icon — 24×24 grid, stroke-based, inherits currentColor. */
export function GripVerticalIcon({size = 20, strokeWidth = 1.75, className, ...rest}: GripVerticalIconProps) {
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
      <circle cx="9.3" cy="5.5" r="1.15" fill="currentColor" stroke="none" />
      <circle cx="9.3" cy="12" r="1.15" fill="currentColor" stroke="none" />
      <circle cx="9.3" cy="18.5" r="1.15" fill="currentColor" stroke="none" />
      <circle cx="14.7" cy="5.5" r="1.15" fill="currentColor" stroke="none" />
      <circle cx="14.7" cy="12" r="1.15" fill="currentColor" stroke="none" />
      <circle cx="14.7" cy="18.5" r="1.15" fill="currentColor" stroke="none" />
    </svg>
  );
}
