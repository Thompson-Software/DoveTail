import type {ReactNode} from 'react';
import {cn} from './cn';

export interface StatCardProps {
  label: ReactNode;
  value: ReactNode;
  /** Change indicator — e.g. +12% or -3. */
  delta?: ReactNode;
  /** Direction colors the delta. up=green, down=red (or inverse for costs). */
  trend?: 'up' | 'down' | 'neutral';
  /** Inverts the trend coloring — for metrics where down is good. */
  invertTrend?: boolean;
  icon?: ReactNode;
  /** Footer sparkline or note. */
  footer?: ReactNode;
  className?: string;
}

/** KPI tile — big number, label, trend delta. */
export function StatCard({label, value, delta, trend, invertTrend = false, icon, footer, className}: StatCardProps) {
  const good = trend === 'neutral' ? 'neutral' : (trend === 'up') !== invertTrend;
  const deltaClass =
    trend === 'neutral' || trend == null
      ? 'text-fg-muted'
      : good
        ? 'text-success-text'
        : 'text-danger-text';

  return (
    <div className={cn('flex flex-col gap-2 rounded-xl border border-border bg-surface p-4', className)}>
      <div className="flex items-center justify-between">
        <span className="text-sm font-medium text-fg-muted">{label}</span>
        {icon && <span aria-hidden="true" className="text-fg-subtle">{icon}</span>}
      </div>
      <div className="flex flex-wrap items-baseline gap-x-2">
        <span className="text-2xl font-semibold tabular-nums text-fg">{value}</span>
        {delta && (
          <span className={cn('flex items-center gap-0.5 text-sm font-medium tabular-nums', deltaClass)}>
            {trend && trend !== 'neutral' && (
              <svg width="10" height="10" viewBox="0 0 10 10" fill="none" aria-hidden="true"
                className={cn(trend === 'down' && 'rotate-180')}>
                <path d="M5 1.5l3.5 6h-7L5 1.5z" fill="currentColor" />
              </svg>
            )}
            {delta}
          </span>
        )}
      </div>
      {footer && <div className="text-xs text-fg-subtle">{footer}</div>}
    </div>
  );
}
