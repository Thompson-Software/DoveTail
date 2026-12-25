import './badge.css';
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
  neutral: 'dt-badge--neutral',
  accent: 'dt-badge--accent',
  success: 'dt-badge--success',
  warning: 'dt-badge--warning',
  danger: 'dt-badge--danger',
  info: 'dt-badge--info',
};

export function Badge({tone = 'neutral', icon, size = 'md', className, children, ...rest}: BadgeProps) {
  return (
    <span
      className={cn(
        cn(
          'dt-badge',
          size === 'sm' ? 'dt-badge--sm' : 'dt-badge--md',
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
