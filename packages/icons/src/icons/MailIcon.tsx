import type {SVGProps} from 'react';

export interface MailIconProps extends SVGProps<SVGSVGElement> {
  /** Width and height in px — icons are square. */
  size?: number;
  strokeWidth?: number;
}

/** Mail icon — 24×24 grid, stroke-based, inherits currentColor. */
export function MailIcon({size = 20, strokeWidth = 1.75, className, ...rest}: MailIconProps) {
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
      <rect x="2.5" y="4.5" width="19" height="15" rx="2" />
      <path d="M3 7l9 6 9-6" />
    </svg>
  );
}
