import {useEffect, useRef, useState} from 'react';
import type {ReactNode} from 'react';
import {cn} from './cn';
import {IconButton} from './icon-button';

export interface SpeedDialAction {
  id: string;
  label: string;
  icon: ReactNode;
  onClick?: () => void;
}

export interface SpeedDialProps {
  actions: SpeedDialAction[];
  /** Main button content — defaults to a plus that rotates when open. */
  icon?: ReactNode;
  direction?: 'up' | 'down' | 'left' | 'right';
  'aria-label'?: string;
  className?: string;
}

/** Expandable FAB — primary action fans out secondary actions. */
export function SpeedDial({actions, icon, direction = 'up', 'aria-label': ariaLabel = 'Quick actions', className}: SpeedDialProps) {
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const onDoc = (e: MouseEvent) => {
      if (!rootRef.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener('mousedown', onDoc);
    return () => document.removeEventListener('mousedown', onDoc);
  }, [open]);

  const vertical = direction === 'up' || direction === 'down';

  return (
    <div
      ref={rootRef}
      className={cn(
        'relative flex items-center gap-3',
        vertical ? 'flex-col' : 'flex-row',
        direction === 'up' && 'flex-col-reverse',
        direction === 'left' && 'flex-row-reverse',
        className,
      )}>
      <button
        type="button"
        aria-label={ariaLabel}
        aria-expanded={open}
        onClick={() => setOpen(!open)}
        className={cn(
          'flex size-12 cursor-pointer items-center justify-center rounded-full bg-accent-strong text-accent-strong-fg shadow-md',
          'transition hover:shadow-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent motion-reduce:transition-none',
        )}>
        <span className={cn('transition-transform motion-reduce:transition-none', open && 'rotate-45')}>
          {icon ?? (
            <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
              <path d="M9 3v12M3 9h12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            </svg>
          )}
        </span>
      </button>
      {open && actions.map((action) => (
        <span key={action.id} className="flex items-center gap-2">
          <span className="whitespace-nowrap rounded-md bg-inverse px-2 py-1 text-xs font-medium text-inverse-fg shadow-sm">
            {action.label}
          </span>
          <IconButton
            variant="secondary"
            aria-label={action.label}
            tooltip={null}
            onClick={() => { action.onClick?.(); setOpen(false); }}
            className="rounded-full shadow-md">
            {action.icon}
          </IconButton>
        </span>
      ))}
    </div>
  );
}
