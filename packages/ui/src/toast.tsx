import {createContext, useCallback, useContext, useEffect, useMemo, useRef, useState} from 'react';
import type {HTMLAttributes, PointerEvent as ReactPointerEvent, ReactNode, Ref} from 'react';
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
  /** Horizontal swipe-to-dismiss — which edge direction counts as dismissal.
   *  null disables the gesture. */
  swipeDirection?: 'left' | 'right' | 'either' | null;
  ref?: Ref<HTMLDivElement>;
}

/** Single toast card — usually rendered by <ToastProvider>, but usable standalone.
 *  Drag horizontally toward the edge to flick it away. */
export function Toast({toast, onDismiss, swipeDirection = null, className, ref, ...rest}: ToastProps) {
  const tone = toast.tone ?? 'default';
  const [dragX, setDragX] = useState(0);
  const startX = useRef(0);
  useEffect(() => {
    if (!toast.duration) return;
    const t = setTimeout(() => onDismiss?.(), toast.duration);
    return () => clearTimeout(t);
  }, [toast.duration, onDismiss]);

  const allowed = (dx: number): boolean => {
    if (!swipeDirection) return false;
    if (swipeDirection === 'either') return true;
    return swipeDirection === 'left' ? dx < 0 : dx > 0;
  };

  const onPointerDown = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (!swipeDirection || (e.target as HTMLElement).closest('button, a, input')) return;
    startX.current = e.clientX;
    (e.currentTarget as HTMLElement).setPointerCapture?.(e.pointerId);
    setDragX(0);
  };
  const onPointerMove = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (dragX === 0 && Math.abs(e.clientX - startX.current) < 4) return;
    if (startX.current === 0) return;
    const dx = e.clientX - startX.current;
    if (allowed(dx)) setDragX(dx);
    else setDragX(0);
  };
  const onPointerUp = () => {
    if (!swipeDirection) return;
    if (Math.abs(dragX) > 72) onDismiss?.();
    else setDragX(0);
    startX.current = 0;
  };

  return (
    <div
      ref={ref}
      role="status"
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={onPointerUp}
      onPointerCancel={onPointerUp}
      className={cn(
        'pointer-events-auto flex w-80 items-start gap-3 rounded-lg bg-surface p-4 shadow-overlay',
        swipeDirection && 'touch-pan-y',
        dragX === 0 && 'motion-safe:transition-transform motion-safe:duration-150',
        className,
      )}
      style={dragX !== 0 ? {transform: `translateX(${dragX}px)`, opacity: Math.max(0.3, 1 - Math.abs(dragX) / 160)} : undefined}
      {...rest}>
      {tone !== 'default' && <span className={cn('flex h-5 shrink-0 items-center', toneClass[tone])}>{toneIcon[tone]}</span>}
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

export type ToastPosition =
  | 'top-left' | 'top-center' | 'top-right'
  | 'bottom-left' | 'bottom-center' | 'bottom-right';

export interface ToastProviderProps {
  /** Max visible toasts — older ones dismiss. */
  limit?: number;
  /** Where the stack anchors — default bottom-right. */
  position?: ToastPosition;
  children: ReactNode;
}

const positionClasses: Record<ToastPosition, string> = {
  'top-left': 'top-4 left-4 items-start',
  'top-center': 'top-4 left-1/2 -translate-x-1/2 items-center',
  'top-right': 'top-4 right-4 items-end',
  'bottom-left': 'bottom-4 left-4 items-start',
  'bottom-center': 'bottom-4 left-1/2 -translate-x-1/2 items-center',
  'bottom-right': 'bottom-4 right-4 items-end',
};

function swipeFor(position: ToastPosition): ToastProps['swipeDirection'] {
  if (position.endsWith('left')) return 'left';
  if (position.endsWith('right')) return 'right';
  return 'either';
}

/** Toast stack manager — positional, swipe-to-dismiss, screen-reader polite region.
 *  Wrap the app, then call useToast().toast({title: 'Saved'}). */
export function ToastProvider({limit = 4, position = 'bottom-right', children}: ToastProviderProps) {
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
        className={cn('pointer-events-none fixed z-toast flex flex-col gap-2', positionClasses[position])}>
        {toasts.map((t) => (
          <Toast key={t.id} toast={t} onDismiss={() => dismiss(t.id)} swipeDirection={swipeFor(position)} />
        ))}
      </div>
    </ToastContext.Provider>
  );
}
