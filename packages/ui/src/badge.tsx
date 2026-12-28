import type {HTMLAttributes, ReactNode} from 'react';
import {cn} from './cn';

export type BadgeTone = 'neutral' | 'accent' | 'success' | 'warning' | 'danger' | 'info';

export interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  tone?: BadgeTone;
  /** Optional leading dot/icon. */
  icon?: ReactNode;
  size?: 'sm' | 'md';
}

const tones: Record<BadgeTone, string> = {
  neutral: 'bg-muted text-fg',
  accent: 'bg-accent-soft text-accent-text',
  success: 'bg-success-soft text-success-text',
  warning: 'bg-warning-soft text-warning-text',
  danger: 'bg-danger-soft text-danger-text',
  info: 'bg-info-soft text-info-text',
};

export function Badge({tone = 'neutral', icon, size = 'md', className, children, ...rest}: BadgeProps) {
  return (
    <span
      className={cn(
        cn(
          'inline-flex items-center gap-1.5 whitespace-nowrap rounded-full font-medium',
          size === 'sm' ? 'px-1.5 py-0 text-xs' : 'px-2.5 py-0.5 text-xs',
        ),
        tones[tone],
        className,
      )}
      {...rest}>
      {icon}
      {children}
    </span>
  );
}
