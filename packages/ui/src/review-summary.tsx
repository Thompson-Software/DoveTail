import {useMemo} from 'react';
import type {ReactNode} from 'react';
import {cn} from './cn';
import {Rating} from './rating';

export interface ReviewSummaryProps {
  /** Count per star level — index 0 is 1-star, index 4 is 5-star. */
  distribution: number[];
  /** Total review count — defaults to the distribution sum. */
  total?: number;
  /** Leading content — e.g. "Based on verified purchases". */
  caption?: ReactNode;
  /** Click handler per star row — filtering by that rating. */
  onSelectStars?: (stars: number) => void;
  className?: string;
}

/** Star distribution bars + weighted average — the honest face of a review
 *  count. One bar per level, biggest share normalizes the scale. */
export function ReviewSummary({distribution, total, caption, onSelectStars, className}: ReviewSummaryProps) {
  const stats = useMemo(() => {
    const count = distribution.reduce((a, b) => a + b, 0);
    const weighted = distribution.reduce((sum, c, i) => sum + c * (i + 1), 0);
    const avg = count > 0 ? weighted / count : 0;
    const max = Math.max(1, ...distribution);
    return {count, avg, max};
  }, [distribution]);

  const shown = total ?? stats.count;

  return (
    <div className={cn('flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-6', className)}>
      <div className="flex shrink-0 flex-col items-start gap-1">
        <span className="text-3xl font-semibold tabular-nums text-fg">{stats.avg.toFixed(1)}</span>
        <Rating value={Math.round(stats.avg * 2) / 2} readOnly size="sm" aria-label={`${stats.avg.toFixed(1)} out of 5`} />
        <span className="text-xs text-fg-subtle">{shown.toLocaleString()} reviews</span>
        {caption && <span className="text-xs text-fg-subtle">{caption}</span>}
      </div>
      <div className="flex min-w-0 flex-1 flex-col gap-1">
        {[5, 4, 3, 2, 1].map((stars) => {
          const count = distribution[stars - 1] ?? 0;
          const widthPct = (count / stats.max) * 100;
          const row = (
            <>
              <span className="w-7 shrink-0 text-right text-xs tabular-nums text-fg-muted">{stars}★</span>
              <span className="h-2 min-w-0 flex-1 overflow-hidden rounded-full bg-muted">
                <span
                  className="block h-full rounded-full bg-accent-strong transition-[width] motion-reduce:transition-none"
                  style={{width: `${widthPct}%`}}
                />
              </span>
              <span className="w-9 shrink-0 text-right text-xs tabular-nums text-fg-subtle">{count.toLocaleString()}</span>
            </>
          );
          return onSelectStars ? (
            <button
              key={stars}
              type="button"
              onClick={() => onSelectStars(stars)}
              aria-label={`Show ${stars}-star reviews — ${count}`}
              className="flex cursor-pointer items-center gap-2 rounded px-1 py-1 transition-colors hover:bg-subtle focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent">
              {row}
            </button>
          ) : (
            <div key={stars} className="flex items-center gap-2 px-1 py-1">
              {row}
            </div>
          );
        })}
      </div>
    </div>
  );
}
