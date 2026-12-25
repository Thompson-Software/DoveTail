import type {SVGProps} from 'react';

export interface WebhookIconProps extends SVGProps<SVGSVGElement> {
  /** Width and height in px — icons are square. */
  size?: number;
  strokeWidth?: number;
}

/** Webhook icon — 24×24 grid, stroke-based, inherits currentColor. */
export function WebhookIcon({size = 20, strokeWidth = 1.75, className, ...rest}: WebhookIconProps) {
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
      <path d="M7.56 8.01 A4.6 4.6 0 1 0 16.44 8.01" />
      <path d="M16.44 15.99 A4.6 4.6 0 1 1 7.83 12.86" />
    </svg>
  );
}
