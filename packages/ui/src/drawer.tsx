import {useEffect} from 'react';
import type {ReactNode} from 'react';
import {cn} from './cn';
import {Button} from './button';

export interface DrawerProps {
  open: boolean;
  onOpenChange?: (open: boolean) => void;
  side?: 'left' | 'right' | 'bottom';
  title?: ReactNode;
  description?: ReactNode;
  footer?: ReactNode;
  className?: string;
  children?: ReactNode;
}

/** Edge-anchored panel (side sheet / bottom sheet) — Escape and backdrop
 *  dismiss, body scroll locked while open. */
export function Drawer({
  open,
  onOpenChange,
  side = 'right',
  title,
  description,
  footer,
  className,
  children,
}: DrawerProps) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onOpenChange?.(false);
    };
    document.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [open, onOpenChange]);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-overlay">
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-scrim"
        onClick={() => onOpenChange?.(false)}
      />
      <div
        role="dialog"
        aria-modal="true"
        className={cn(
          'absolute flex flex-col border-border bg-surface shadow-lg',
          side === 'right' && 'inset-y-0 right-0 w-full max-w-sm border-l',
          side === 'left' && 'inset-y-0 left-0 w-full max-w-sm border-r',
          side === 'bottom' && 'inset-x-0 bottom-0 max-h-[85vh] rounded-t-xl border-t',
          className,
        )}>
        {(title || description) && (
          <div className="flex items-start justify-between gap-4 border-b border-border-soft p-5">
            <div className="flex flex-col gap-1">
              {title && <h2 className="text-lg font-semibold text-fg">{title}</h2>}
              {description && <p className="text-sm text-fg-muted">{description}</p>}
            </div>
            <Button
              variant="ghost"
              size="sm"
              aria-label="Close"
              className="-mr-2 -mt-1 h-8 w-8 shrink-0 px-0"
              onClick={() => onOpenChange?.(false)}>
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
                <path d="M1 1l12 12M13 1L1 13" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
              </svg>
            </Button>
          </div>
        )}
        <div className="flex-1 overflow-y-auto p-5 text-sm text-fg">{children}</div>
        {footer && <div className="flex justify-end gap-2 border-t border-border-soft p-4">{footer}</div>}
      </div>
    </div>
  );
}
