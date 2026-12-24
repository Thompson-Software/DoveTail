import {useEffect} from 'react';
import type {ReactNode} from 'react';
import {cn} from './cn';

export interface ActionSheetAction {
  id: string;
  label: ReactNode;
  icon?: ReactNode;
  destructive?: boolean;
  disabled?: boolean;
  onSelect?: () => void;
}

export interface ActionSheetProps {
  open: boolean;
  onOpenChange?: (open: boolean) => void;
  title?: ReactNode;
  actions: ActionSheetAction[];
  cancelLabel?: ReactNode;
}

/** Mobile-style bottom action list — big tap targets, grouped cancel. */
export function ActionSheet({open, onOpenChange, title, actions, cancelLabel = 'Cancel'}: ActionSheetProps) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onOpenChange?.(false);
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [open, onOpenChange]);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-overlay flex items-end justify-center sm:p-4">
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-scrim"
        onClick={() => onOpenChange?.(false)}
      />
      <div
        role="dialog"
        aria-modal="true"
        className="relative flex w-full max-w-md flex-col gap-2 p-3">
        <div className="overflow-hidden rounded-xl border border-border bg-surface shadow-lg">
          {title && (
            <div className="border-b border-border-soft px-4 py-3 text-center text-sm text-fg-muted">{title}</div>
          )}
          {actions.map((action) => (
            <button
              key={action.id}
              type="button"
              disabled={action.disabled}
              onClick={() => {
                action.onSelect?.();
                onOpenChange?.(false);
              }}
              className={cn(
                'flex min-h-12 w-full cursor-pointer items-center justify-center gap-2 border-b border-border-soft px-4 py-3 text-md transition-colors last:border-b-0',
                'hover:bg-subtle focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-accent',
                'disabled:cursor-not-allowed disabled:opacity-50',
                action.destructive ? 'font-medium text-danger-text' : 'text-accent-text',
              )}>
              {action.icon}
              {action.label}
            </button>
          ))}
        </div>
        <button
          type="button"
          onClick={() => onOpenChange?.(false)}
          className="min-h-12 w-full cursor-pointer rounded-xl border border-border bg-surface px-4 py-3 text-md font-semibold text-fg shadow-lg transition-colors hover:bg-subtle focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent">
          {cancelLabel}
        </button>
      </div>
    </div>
  );
}
