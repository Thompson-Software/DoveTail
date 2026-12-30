import {useEffect, useRef, useState} from 'react';
import type {PointerEvent as ReactPointerEvent, ReactNode} from 'react';
import {cn} from './cn';

export interface BottomSheetProps {
  open: boolean;
  onOpenChange?: (open: boolean) => void;
  title?: ReactNode;
  /** Fraction of viewport height the sheet covers — default 0.5. */
  height?: number;
  /** Disable the swipe-to-dismiss gesture, e.g. when content is destructively interactive. */
  swipeDismiss?: boolean;
  footer?: ReactNode;
  className?: string;
  children?: ReactNode;
}

/** Mobile-first bottom-anchored sheet — Escape/backdrop dismiss, scroll lock,
 *  and a drag handle that follows the finger and dismisses past the midpoint. */
export function BottomSheet({
  open,
  onOpenChange,
  title,
  height = 0.5,
  swipeDismiss = true,
  footer,
  className,
  children,
}: BottomSheetProps) {
  const [drag, setDrag] = useState<number | null>(null);
  const startY = useRef(0);
  const dragging = useRef(false);
  const lastDelta = useRef(0);
  const sheetRef = useRef<HTMLDivElement>(null);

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

  useEffect(() => {
    if (open) setDrag(null);
  }, [open]);

  if (!open) return null;

  const sheetHeight = Math.min(0.92, Math.max(0.25, height));

  const onPointerDown = (e: ReactPointerEvent) => {
    if (!swipeDismiss) return;
    startY.current = e.clientY;
    dragging.current = true;
    setDrag(0);
    (e.target as HTMLElement).setPointerCapture?.(e.pointerId);
  };

  const onPointerMove = (e: ReactPointerEvent) => {
    if (!dragging.current) return;
    const delta = Math.max(0, e.clientY - startY.current);
    lastDelta.current = delta;
    setDrag(delta);
  };

  const onPointerUp = () => {
    if (!dragging.current) return;
    dragging.current = false;
    const sheetH = sheetRef.current?.offsetHeight ?? 300;
    const d = lastDelta.current;
    lastDelta.current = 0;
    setDrag(null);
    if (d > sheetH * 0.4) onOpenChange?.(false);
  };

  return (
    <div className="fixed inset-0 z-overlay">
      <button
        type="button"
        aria-label="Dismiss sheet"
        onClick={() => onOpenChange?.(false)}
        className="absolute inset-0 w-full cursor-default bg-fg/40 backdrop-blur-[2px]"
      />
      <div
        ref={sheetRef}
        role="dialog"
        aria-modal="true"
        className={cn(
          'absolute inset-x-0 bottom-0 flex flex-col rounded-t-xl border-t border-x border-border bg-surface shadow-overlay',
          drag == null && 'motion-safe:transition-transform motion-safe:duration-200 motion-safe:ease-out',
          className,
        )}
        style={{
          height: `${sheetHeight * 100}dvh`,
          transform: drag ? `translateY(${drag}px)` : undefined,
        }}>
        <div
          className={cn('flex touch-none flex-col items-center pt-2', swipeDismiss ? 'cursor-grab active:cursor-grabbing' : 'cursor-default')}
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={onPointerUp}
          onPointerCancel={onPointerUp}>
          <span aria-hidden="true" className="h-1 w-9 rounded-full bg-border" />
        </div>
        {title && (
          <div className="border-b border-border-soft px-4 py-3">
            <h2 className="text-md font-semibold text-fg">{title}</h2>
          </div>
        )}
        <div className="min-h-0 flex-1 overflow-y-auto px-4 py-3">{children}</div>
        {footer && <div className="border-t border-border-soft px-4 py-3">{footer}</div>}
      </div>
    </div>
  );
}
