import type {HTMLAttributes, ReactNode, Ref} from 'react';
import {cn} from './cn';

export interface AlertBannerProps extends HTMLAttributes<HTMLDivElement> {
  tone?: 'info' | 'success' | 'warning' | 'danger' | 'accent';
  /** Trailing action — usually a small ghost Button. */
  action?: ReactNode;
  onDismiss?: () => void;
  icon?: ReactNode;
  ref?: Ref<HTMLDivElement>;
}

const tones = {
  info: 'border-info/30 bg-info-soft text-info-text',
  success: 'border-success/30 bg-success-soft text-success-text',
  warning: 'border-warning/30 bg-warning-soft text-warning-text',
  danger: 'border-danger/30 bg-danger-soft text-danger-text',
  accent: 'border-accent/30 bg-accent-soft text-accent-text',
};

/** Full-width strip — page-level announcements, system status, notices. */
export function AlertBanner({tone = 'info', action, onDismiss, icon, className, children, ref, ...rest}: AlertBannerProps) {
  return (
    <div
      ref={ref}
      role="alert"
      className={cn('flex items-center justify-center gap-3 border-b px-4 py-2.5 text-sm font-medium', tones[tone], className)}
      {...rest}>
      {icon && <span aria-hidden="true" className="shrink-0">{icon}</span>}
      <span className="flex-1 text-center sm:flex-none">{children}</span>
      {action && <span className="shrink-0">{action}</span>}
      {onDismiss && (
        <button
          type="button"
          aria-label="Dismiss"
          onClick={onDismiss}
          className="shrink-0 cursor-pointer rounded-md p-1.5 transition-colors hover:bg-black/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-current">
          <svg width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden="true">
            <path d="M1 1l10 10M11 1L1 11" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
          </svg>
        </button>
      )}
    </div>
  );
}
