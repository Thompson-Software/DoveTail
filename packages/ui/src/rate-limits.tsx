import type {ReactNode} from 'react';
import {cn} from './cn';
import {UsageMeter} from './usage-meter';

export interface RateLimitQuota {
  /** Quota label, e.g. "Requests". */
  label: ReactNode;
  used: number;
  limit: number;
  /** Window label, e.g. "per minute", "this month". */
  window?: ReactNode;
  /** Resets at — rendered as-is, e.g. "resets in 42s". */
  resetsIn?: ReactNode;
}

export interface RateLimitsProps {
  quotas: RateLimitQuota[];
  /** Overall heading. */
  title?: ReactNode;
  className?: string;
}

/** API quota meters — UsageMeter rows with window and reset context. Values
 *  arrive as props; the component renders state, it does not poll. */
export function RateLimits({quotas, title, className}: RateLimitsProps) {
  return (
    <div className={cn('rounded-lg border border-border bg-surface px-4 py-3', className)}>
      {title && <div className="mb-2 text-sm font-medium text-fg">{title}</div>}
      <div className="flex flex-col gap-3">
        {quotas.map((q, i) => {
          return (
            <div key={i} className="flex flex-col gap-1">
              <div className="flex items-baseline justify-between gap-3">
                <span className="text-sm text-fg">{q.label}</span>
                <span className="text-xs tabular-nums text-fg-muted">
                  {q.used.toLocaleString()} / {q.limit.toLocaleString()}
                  {q.window ? <span className="text-fg-subtle"> {q.window}</span> : null}
                </span>
              </div>
              <UsageMeter value={q.used} max={q.limit} />
              {q.resetsIn && <span className="text-xs text-fg-subtle">{q.resetsIn}</span>}
            </div>
          );
        })}
      </div>
    </div>
  );
}
