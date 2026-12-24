import {useEffect, useRef, useState} from 'react';
import type {ReactNode} from 'react';
import {cn} from './cn';

export interface HoldToConfirmProps {
  children: ReactNode;
  /** ms the button must be held. */
  duration?: number;
  onConfirm?: () => void;
  variant?: 'primary' | 'danger';
  disabled?: boolean;
  className?: string;
}

/** Press-and-hold button — fills while held, fires onConfirm when full.
 *  Releasing early resets. For irreversible actions. */
export function HoldToConfirm({children, duration = 1200, onConfirm, variant = 'danger', disabled, className}: HoldToConfirmProps) {
  const [progress, setProgress] = useState(0);
  const raf = useRef<number>(0);
  const startTime = useRef(0);
  const done = useRef(false);

  const stop = () => {
    cancelAnimationFrame(raf.current);
    if (!done.current) setProgress(0);
  };

  const tick = (now: number) => {
    const p = Math.min((now - startTime.current) / duration, 1);
    setProgress(p);
    if (p >= 1) {
      done.current = true;
      onConfirm?.();
      setTimeout(() => { setProgress(0); done.current = false; }, 400);
      return;
    }
    raf.current = requestAnimationFrame(tick);
  };

  const start = () => {
    if (disabled) return;
    done.current = false;
    startTime.current = performance.now();
    raf.current = requestAnimationFrame(tick);
  };

  useEffect(() => () => cancelAnimationFrame(raf.current), []);

  return (
    <button
      type="button"
      disabled={disabled}
      onPointerDown={start}
      onPointerUp={stop}
      onPointerLeave={stop}
      onKeyDown={(e) => { if ((e.key === 'Enter' || e.key === ' ') && !e.repeat) start(); }}
      onKeyUp={stop}
      aria-label={typeof children === 'string' ? `${children} (hold to confirm)` : 'Hold to confirm'}
      className={cn(
        'relative inline-flex h-10 cursor-pointer select-none items-center justify-center overflow-hidden rounded-md px-4 text-md font-medium',
        'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent',
        'disabled:cursor-not-allowed disabled:opacity-60',
        variant === 'danger' ? 'bg-danger-strong text-danger-strong-fg' : 'bg-accent-strong text-accent-strong-fg',
        className,
      )}>
      <span
        aria-hidden="true"
        className="absolute inset-y-0 left-0 bg-black/20"
        style={{width: `${progress * 100}%`}}
      />
      <span className="relative">{children}</span>
    </button>
  );
}
