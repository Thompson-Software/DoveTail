import {useEffect, useRef, useState} from 'react';
import {cn} from './cn';

export interface ChatFeedbackProps {
  /** Currently picked rating — controlled. */
  value?: 'up' | 'down' | null;
  onChange?: (value: 'up' | 'down' | null) => void;
  /** Negative-feedback reasons — when provided, picking thumbs-down opens
   *  a small popover of chips. */
  reasons?: string[];
  onReason?: (reason: string) => void;
  className?: string;
}

/** Thumbs up/down on a response, with an optional reason popover when the
 *  answer missed. */
export function ChatFeedback({value = null, onChange, reasons, onReason, className}: ChatFeedbackProps) {
  const [asking, setAsking] = useState(false);
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!asking) return;
    const close = (e: MouseEvent) => {
      if (root.current && !root.current.contains(e.target as Node)) setAsking(false);
    };
    const esc = (e: globalThis.KeyboardEvent) => {
      if (e.key === 'Escape') setAsking(false);
    };
    document.addEventListener('mousedown', close);
    document.addEventListener('keydown', esc);
    return () => {
      document.removeEventListener('mousedown', close);
      document.removeEventListener('keydown', esc);
    };
  }, [asking]);

  const pick = (rating: 'up' | 'down') => {
    const next = value === rating ? null : rating;
    onChange?.(next);
    setAsking(next === 'down' && !!reasons?.length);
  };

  const btn = (active: boolean) =>
    cn(
      'flex min-h-7 min-w-7 cursor-pointer items-center justify-center rounded-md transition motion-reduce:transition-none',
      'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent',
      active ? 'bg-subtle text-fg' : 'text-fg-subtle hover:bg-subtle hover:text-fg active:bg-muted',
    );

  return (
    <div ref={root} className={cn('relative inline-flex items-center gap-0.5', className)}>
      <button
        type="button"
        aria-label="Good response"
        aria-pressed={value === 'up'}
        onClick={() => pick('up')}
        className={btn(value === 'up')}>
        <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
          <path
            d="M4.5 12V6.5m0 0L7.3 1.8c.8 0 1.4.7 1.3 1.5l-.3 1.7h2.9a1.4 1.4 0 011.3 1.9l-1.2 4a1.4 1.4 0 01-1.3 1H4.5m0-5.4v5.5m0-5.5H2.9a.4.4 0 00-.4.4v4.6c0 .2.2.4.4.4h1.6"
            stroke="currentColor"
            strokeWidth="1.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </button>
      <button
        type="button"
        aria-label="Bad response"
        aria-pressed={value === 'down'}
        onClick={() => pick('down')}
        className={btn(value === 'down')}>
        <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
          <path
            d="M9.5 2v5.5m0 0l-2.8 4.7c-.8 0-1.4-.7-1.3-1.5l.3-1.7H2.8a1.4 1.4 0 01-1.3-1.9l1.2-4a1.4 1.4 0 011.3-1h5.5m0 5.4V2m0 5.4h1.6c.2 0 .4-.2.4-.4V2.4a.4.4 0 00-.4-.4H9.5"
            stroke="currentColor"
            strokeWidth="1.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </button>
      {asking && reasons && (
        <div
          role="group"
          aria-label="What went wrong?"
          className="absolute left-0 top-full z-dropdown mt-1.5 flex w-52 flex-col gap-1 rounded-lg bg-surface p-2 shadow-overlay">
          <div className="px-1 pb-0.5 text-xs font-medium text-fg-subtle">What went wrong?</div>
          {reasons.map((reason) => (
            <button
              key={reason}
              type="button"
              onClick={() => {
                onReason?.(reason);
                setAsking(false);
              }}
              className="cursor-pointer rounded-md px-2 py-1.5 text-left text-sm text-fg-muted transition hover:bg-subtle hover:text-fg motion-reduce:transition-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent">
              {reason}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
