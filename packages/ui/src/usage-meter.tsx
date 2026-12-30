import type {ReactNode} from 'react';
import {cn} from './cn';

export interface UsageMeterProps {
  /** Current usage. */
  value: number;
  /** Limit/quota. */
  max: number;
  label?: ReactNode;
  /** Unit label shown after numbers, e.g. "GB", "seats". */
  unit?: string;
  /** % of max at which the meter turns warning/danger. */
  warnAt?: number;
  dangerAt?: number;
  /** Trailing action — upgrade link, manage button. */
  action?: ReactNode;
  /** Number formatter for the readout — e.g. compact k-formatting. */
  format?: (n: number) => string;
  className?: string;
}

/** Quota bar — plan usage, storage, seat counts. Color shifts near the cap. */
export function UsageMeter({value, max, label, unit, warnAt = 70, dangerAt = 90, action, format = (n) => n.toLocaleString(), className}: UsageMeterProps) {
  const pct = Math.min(Math.round((value / max) * 100), 100);
  const tone = pct >= dangerAt ? 'danger' : pct >= warnAt ? 'warning' : 'accent';
  const barColor = {danger: 'bg-danger', warning: 'bg-warning', accent: 'bg-accent'}[tone];

  return (
    <div className={cn('flex w-full max-w-sm flex-col gap-1.5', className)}>
      <div className="flex items-baseline justify-between gap-2">
        <span className="text-sm font-medium text-fg">{label}</span>
        <span className="flex items-baseline gap-2">
          <span className="text-sm tabular-nums text-fg-muted">
            <span className={cn('font-semibold', tone !== 'accent' && (tone === 'danger' ? 'text-danger-text' : 'text-warning-text'))}>
              {format(value)}
            </span>
            {' / '}{format(max)}{unit ? ` ${unit}` : ''}
          </span>
          {action}
        </span>
      </div>
      <div
        role="meter"
        aria-valuenow={value}
        aria-valuemin={0}
        aria-valuemax={max}
        aria-label={typeof label === 'string' ? label : 'Usage'}
        className="h-2 overflow-hidden rounded-full bg-muted">
        <div
          className={cn('h-full rounded-full transition-[width] duration-500 motion-reduce:transition-none', barColor)}
          style={{width: `${pct}%`}}
        />
      </div>
    </div>
  );
}
