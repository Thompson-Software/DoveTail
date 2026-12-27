import type {ReactNode} from 'react';
import {cn} from './cn';

export interface ThinkingIndicatorProps {
  /** Visual style — bouncing dots or a breathing label. */
  variant?: 'dots' | 'shimmer';
  /** Accessible/visible label — defaults to "Thinking". Pass null for dots-only. */
  label?: ReactNode;
  /** Seconds elapsed, rendered as m:ss. Advance it from the app —
   *  the component renders state, it does not count. */
  elapsed?: number;
  className?: string;
}

/** Working-state affordance for an assistant that is busy — dots or shimmer,
 *  optional elapsed time. Calm and static under reduced motion. */
export function ThinkingIndicator({variant = 'dots', label = 'Thinking', elapsed, className}: ThinkingIndicatorProps) {
  const time =
    elapsed !== undefined ? `${Math.floor(elapsed / 60)}:${String(Math.floor(elapsed % 60)).padStart(2, '0')}` : null;

  return (
    <div role="status" className={cn('inline-flex items-center gap-2 text-sm text-fg-muted', className)}>
      {variant === 'dots' ? (
        <>
          <span className="inline-flex items-end gap-1 pb-0.5" aria-hidden="true">
            {[0, 1, 2].map((i) => (
              <span
                key={i}
                className="size-1.5 rounded-full bg-fg-subtle motion-safe:animate-bounce motion-reduce:animate-none"
                style={{animationDelay: `${i * 160}ms`, animationDuration: '1s'}}
              />
            ))}
          </span>
          {label != null && <span>{label}</span>}
        </>
      ) : (
        <span className="text-fg-muted motion-safe:animate-pulse motion-reduce:animate-none">{label}</span>
      )}
      {time && <span className="tabular-nums text-fg-subtle">{time}</span>}
    </div>
  );
}
