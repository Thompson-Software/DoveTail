import type {ReactNode} from 'react';
import {cn} from './cn';
import {RollingNumber} from './rolling-number';

export interface CostEstimateProps {
  /** Estimated total tokens (input + output). Counts in place on change. */
  tokens?: number;
  /** Estimated wall-clock time, e.g. "≈ 2–4 min". */
  duration?: ReactNode;
  /** Estimated cost, e.g. "$0.04". */
  cost?: ReactNode;
  /** Fine print under the metrics — model, assumptions. */
  note?: ReactNode;
  className?: string;
}

function Metric({label, children}: {label: string; children: ReactNode}) {
  return (
    <div className="flex min-w-0 flex-col gap-0.5 px-4 py-3">
      <span className="text-xs font-medium uppercase tracking-wide text-fg-subtle">{label}</span>
      <span className="truncate text-lg font-semibold tabular-nums text-fg">{children}</span>
    </div>
  );
}

/** Pre-run estimate — tokens, time, cost — shown before an agent run starts.
 *  Token counts animate via RollingNumber as estimates refine. */
export function CostEstimate({tokens, duration, cost, note, className}: CostEstimateProps) {
  return (
    <div className={cn('overflow-hidden rounded-lg border border-border bg-surface', className)}>
      <div className="flex flex-wrap items-stretch divide-x divide-border-soft">
        {tokens !== undefined && (
          <Metric label="Est. tokens">
            <RollingNumber value={tokens} format={(v) => Math.round(v).toLocaleString()} />
          </Metric>
        )}
        {duration !== undefined && duration !== null && <Metric label="Est. time">{duration}</Metric>}
        {cost !== undefined && cost !== null && <Metric label="Est. cost">{cost}</Metric>}
      </div>
      {note && <div className="border-t border-border-soft bg-subtle px-4 py-2 text-xs text-fg-muted">{note}</div>}
    </div>
  );
}
