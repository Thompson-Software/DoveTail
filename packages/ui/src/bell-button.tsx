import type {ReactNode} from 'react';
import {cn} from './cn';
import {IconButton} from './icon-button';

export interface BellButtonProps {
  /** Unread count — shows a badge dot/number when > 0. */
  count?: number;
  onClick?: () => void;
  'aria-label'?: string;
  className?: string;
  icon?: ReactNode;
}

/** Notification bell with an unread count badge. */
export function BellButton({count = 0, onClick, 'aria-label': ariaLabel, className, icon}: BellButtonProps) {
  return (
    <span className={cn('relative inline-flex', className)}>
      <IconButton
        aria-label={ariaLabel ?? (count > 0 ? `Notifications, ${count} unread` : 'Notifications')}
        tooltip={null}
        onClick={onClick}>
        {icon ?? (
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
            <path d="M8 1.5a4.5 4.5 0 00-4.5 4.5v3L2 11.5h12L12.5 9V6A4.5 4.5 0 008 1.5z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
            <path d="M6.5 14a1.5 1.5 0 003 0" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
          </svg>
        )}
      </IconButton>
      {count > 0 && (
        <span className="pointer-events-none absolute -right-0.5 -top-0.5 flex h-5 min-w-5 items-center justify-center rounded-full bg-danger-strong px-1 text-xs font-semibold text-danger-strong-fg">
          {count > 99 ? '99+' : count}
        </span>
      )}
    </span>
  );
}
