import {useEffect, useRef, useId} from 'react';
import type {HTMLAttributes, ReactNode, Ref} from 'react';
import {cn} from './cn';
import {Button} from './button';

export interface DialogProps extends Omit<HTMLAttributes<HTMLDivElement>, 'title'> {
  /** Controlled open state. */
  open: boolean;
  /** Called when the user dismisses (Escape, backdrop, close button). */
  onOpenChange?: (open: boolean) => void;
  title?: ReactNode;
  description?: ReactNode;
  /** Footer actions — usually Buttons. */
  footer?: ReactNode;
  /** Hide the top-right close button. */
  hideClose?: boolean;
  size?: 'sm' | 'md' | 'lg';
  ref?: Ref<HTMLDivElement>;
}

const sizes = {sm: 'max-w-sm', md: 'max-w-lg', lg: 'max-w-2xl'};

/** Modal dialog — backdrop, Escape/backdrop dismiss, focus moves inside on
 *  open and returns to the previously focused element on close. */
export function Dialog({
  open,
  onOpenChange,
  title,
  description,
  footer,
  hideClose = false,
  size = 'md',
  className,
  children,
  ref,
  ...rest
}: DialogProps) {
  const panelRef = useRef<HTMLDivElement | null>(null);
  const titleId = useId();
  const descId = useId();

  useEffect(() => {
    if (!open) return;
    const prev = document.activeElement as HTMLElement | null;
    const panel = panelRef.current;
    panel?.querySelector<HTMLElement>('button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])')?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onOpenChange?.(false);
      if (e.key === 'Tab' && panel) {
        const els = panel.querySelectorAll<HTMLElement>('button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])');
        if (!els.length) return;
        const first = els[0], last = els[els.length - 1];
        if (e.shiftKey && document.activeElement === first) { last.focus(); e.preventDefault(); }
        else if (!e.shiftKey && document.activeElement === last) { first.focus(); e.preventDefault(); }
      }
    };
    document.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
      prev?.focus?.();
    };
  }, [open, onOpenChange]);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-modal flex items-center justify-center p-4">
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-scrim"
        onClick={() => onOpenChange?.(false)}
      />
      <div
        ref={(node) => {
          panelRef.current = node;
          if (typeof ref === 'function') ref(node);
          else if (ref) ref.current = node;
        }}
        role="dialog"
        aria-modal="true"
        aria-labelledby={title ? titleId : undefined}
        aria-describedby={description ? descId : undefined}
        className={cn(
          'relative w-full rounded-xl border border-border bg-surface shadow-lg',
          'flex flex-col gap-4 p-6',
          sizes[size],
          className,
        )}
        {...rest}>
        {(title || !hideClose) && (
          <div className="flex items-start justify-between gap-4">
            {title ? (
              <h2 id={titleId} className="text-lg font-semibold text-fg text-balance">{title}</h2>
            ) : <span />}
            {!hideClose && (
              <Button
                variant="ghost"
                size="sm"
                aria-label="Close dialog"
                className="-mr-2 -mt-2 h-8 w-8 shrink-0 px-0"
                onClick={() => onOpenChange?.(false)}>
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
                  <path d="M1 1l12 12M13 1L1 13" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                </svg>
              </Button>
            )}
          </div>
        )}
        {description && (
          <p id={descId} className="-mt-2 text-sm text-fg-muted text-pretty">{description}</p>
        )}
        {children && <div className="text-sm text-fg">{children}</div>}
        {footer && <div className="flex justify-end gap-2">{footer}</div>}
      </div>
    </div>
  );
}
