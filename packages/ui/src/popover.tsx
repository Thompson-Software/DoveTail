import {cloneElement, isValidElement, useEffect, useRef, useState} from 'react';
import type {ReactElement, ReactNode} from 'react';
import {cn} from './cn';

export interface PopoverProps {
  /** Single interactive element — its onClick is composed with the toggle. */
  trigger: ReactElement<{onClick?: (e: unknown) => void}>;
  side?: 'top' | 'bottom';
  align?: 'start' | 'center' | 'end';
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
  className?: string;
  children: ReactNode;
}

/** Anchored floating panel — closes on outside click and Escape.
 *  Positions inside a relative wrapper (no floating-ui dependency). */
export function Popover({
  trigger,
  side = 'bottom',
  align = 'start',
  open,
  onOpenChange,
  className,
  children,
}: PopoverProps) {
  const [internal, setInternal] = useState(false);
  const shown = open ?? internal;
  const rootRef = useRef<HTMLDivElement>(null);

  const setShown = (v: boolean) => {
    setInternal(v);
    onOpenChange?.(v);
  };

  useEffect(() => {
    if (!shown) return;
    const onDoc = (e: MouseEvent) => {
      if (!rootRef.current?.contains(e.target as Node)) setShown(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setShown(false);
    };
    document.addEventListener('mousedown', onDoc);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('mousedown', onDoc);
      document.removeEventListener('keydown', onKey);
    };
  }, [shown]);

  const triggerEl = isValidElement(trigger)
    ? cloneElement(trigger, {
        'aria-expanded': shown,
        onClick: (e: unknown) => {
          setShown(!shown);
          trigger.props.onClick?.(e);
        },
      } as never)
    : trigger;

  return (
    <div ref={rootRef} className="relative inline-block">
      {triggerEl}
      {shown && (
        <div
          className={cn(
            'absolute z-dropdown min-w-48 rounded-lg border border-border bg-surface p-2 shadow-overlay',
            side === 'bottom' ? 'top-full mt-2' : 'bottom-full mb-2',
            align === 'start' && 'left-0',
            align === 'center' && 'left-1/2 -translate-x-1/2',
            align === 'end' && 'right-0',
            className,
          )}>
          {children}
        </div>
      )}
    </div>
  );
}
