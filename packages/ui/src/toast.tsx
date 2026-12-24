import {createContext, useCallback, useContext, useEffect, useMemo, useState} from 'react';
import type {HTMLAttributes, ReactNode, Ref} from 'react';
import {cn} from './cn';

type ToastTone = 'default' | 'success' | 'warning' | 'danger' | 'info';

export interface ToastData {
  id: string | number;
  title: ReactNode;
  description?: ReactNode;
  tone?: ToastTone;
  /** ms before auto-dismiss — 0 sticks. */
  duration?: number;
}

interface ToastContextValue {
  toast: (t: Omit<ToastData, 'id'>) => number;
  dismiss: (id: string | number) => void;
}

const ToastContext = createContext<ToastContextValue | null>(null);

/** Imperative toast hook — must be used inside <ToastProvider>. */
export function useToast(): ToastContextValue {
  const ctx = useContext(ToastContext);
  if (!ctx) throw new Error('useToast must be used inside <ToastProvider>');
  return ctx;
}

const toneIcon: Record<Exclude<ToastTone, 'default'>, ReactNode> = {
  success: (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <circle cx="8" cy="8" r="7" stroke="currentColor" strokeWidth="1.5" />
      <path d="M5.5 8.5l2 2 3.5-4.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  ),
  warning: (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path d="M8 2L1.5 13.5h13L8 2z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
      <path d="M8 6.5v3.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      <circle cx="8" cy="11.8" r="0.9" fill="currentColor" />
    </svg>
  ),
  danger: (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <circle cx="8" cy="8" r="7" stroke="currentColor" strokeWidth="1.5" />
      <path d="M5.5 5.5l5 5M10.5 5.5l-5 5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  ),
  info: (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <circle cx="8" cy="8" r="7" stroke="currentColor" strokeWidth="1.5" />
      <path d="M8 7.5v4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      <circle cx="8" cy="5" r="0.9" fill="currentColor" />
    </svg>
  ),
};

const toneClass: Record<ToastTone, string> = {
  default: 'text-fg-subtle',
  success: 'text-success-text',
  warning: 'text-warning-text',
  danger: 'text-danger-text',
  info: 'text-info-text',
};

export interface ToastProps extends HTMLAttributes<HTMLDivElement> {
  toast: ToastData;
  onDismiss?: () => void;
  ref?: Ref<HTMLDivElement>;
}

/** Single toast card — usually rendered by <ToastProvider>, but usable standalone. */
export function Toast({toast, onDismiss, className, ref, ...rest}: ToastProps) {
  const tone = toast.tone ?? 'default';
  useEffect(() => {
    if (!toast.duration) return;
    const t = setTimeout(() => onDismiss?.(), toast.duration);
    return () => clearTimeout(t);
  }, [toast.duration, onDismiss]);

  return (
    <div
      ref={ref}
      role="status"
      className={cn(
        'pointer-events-auto flex w-80 items-start gap-3 rounded-lg border border-border bg-surface p-4 shadow-lg',
        className,
      )}
      {...rest}>
      {tone !== 'default' && <span className={cn('mt-0.5 shrink-0', toneClass[tone])}>{toneIcon[tone]}</span>}
      <div className="flex min-w-0 flex-1 flex-col gap-1">
        <div className="text-sm font-medium text-fg">{toast.title}</div>
        {toast.description && <div className="text-sm text-fg-muted">{toast.description}</div>}
      </div>
      {onDismiss && (
        <button
          type="button"
          aria-label="Dismiss"
          onClick={onDismiss}
          className="shrink-0 cursor-pointer rounded-md p-1 text-fg-subtle transition-colors hover:bg-subtle hover:text-fg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent">
          <svg width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden="true">
            <path d="M1 1l10 10M11 1L1 11" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
          </svg>
        </button>
      )}
    </div>
  );
}

export interface ToastProviderProps {
  /** Max visible toasts — older ones dismiss. */
  limit?: number;
  children: ReactNode;
}

/** Toast stack manager — fixed bottom-right, screen-reader polite region.
 *  Wrap the app, then call useToast().toast({title: 'Saved'}). */
export function ToastProvider({limit = 4, children}: ToastProviderProps) {
  const [toasts, setToasts] = useState<ToastData[]>([]);

  const dismiss = useCallback((id: string | number) => {
    setToasts((ts) => ts.filter((t) => t.id !== id));
  }, []);

  const push = useCallback((t: Omit<ToastData, 'id'>) => {
    const id = Date.now() + Math.random();
    setToasts((ts) => [...ts.slice(-(limit - 1)), {duration: 5000, ...t, id}]);
    return id;
  }, [limit]);

  const value = useMemo(() => ({toast: push, dismiss}), [push, dismiss]);

  return (
    <ToastContext.Provider value={value}>
      {children}
      <div
        aria-live="polite"
        className="pointer-events-none fixed bottom-4 right-4 z-toast flex flex-col items-end gap-2">
        {toasts.map((t) => (
          <Toast key={t.id} toast={t} onDismiss={() => dismiss(t.id)} />
        ))}
      </div>
    </ToastContext.Provider>
  );
}
