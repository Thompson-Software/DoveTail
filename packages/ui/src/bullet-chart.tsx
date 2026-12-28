import type {ReactNode} from 'react';
import {cn} from './cn';
import {formatNum} from './chart-internals';
import {Badge} from './badge';

export interface BulletRange {
  /** Band extends up to this value. Ranges must be ascending. */
  upTo: number;
  tone?: 'danger' | 'warning' | 'success' | 'neutral';
}

export interface BulletChartProps {
  /** Row label — metric name. */
  label?: ReactNode;
  /** Actual value — the dark bar. */
  value: number;
  /** Goal marker — vertical tick. */
  target?: number;
  /** Qualitative bands behind the bar, ascending by upTo. */
  ranges?: BulletRange[];
  /** Domain max — defaults to the largest of value/target/last range. */
  max?: number;
  formatValue?: (v: number) => string;
  className?: string;
}

const bandTones: Record<NonNullable<BulletRange['tone']>, string> = {
  danger: 'var(--dt-danger-soft-solid)',
  warning: 'var(--dt-warning-soft-solid)',
  success: 'var(--dt-success-soft-solid)',
  neutral: 'var(--dt-muted)',
};

/** Bullet chart — actual vs target against qualitative ranges. One row per
 *  metric; stack several for a KPI strip. Values arrive as props. */
export function BulletChart({
  label,
  value,
  target,
  ranges = [],
  max,
  formatValue = formatNum,
  className,
}: BulletChartProps) {
  const domain = Math.max(1, max ?? Math.max(value, target ?? 0, ...ranges.map((r) => r.upTo), 1));
  const pct = (v: number) => `${Math.min(100, Math.max(0, (v / domain) * 100))}%`;

  // expand ranges to cover [0, domain]
  const bands: {from: number; to: number; tone: NonNullable<BulletRange['tone']>}[] = [];
  let cursor = 0;
  for (const r of [...ranges].sort((a, b) => a.upTo - b.upTo)) {
    const to = Math.min(r.upTo, domain);
    if (to > cursor) bands.push({from: cursor, to, tone: r.tone ?? 'neutral'});
    cursor = to;
    if (cursor >= domain) break;
  }
  if (cursor < domain) bands.push({from: cursor, to: domain, tone: 'neutral'});

  return (
    <div className={cn('flex items-center gap-4', className)}>
      {label != null && <div className="w-36 shrink-0 truncate text-sm text-fg">{label}</div>}
      <div className="relative h-9 min-w-0 flex-1">
        {/* qualitative bands */}
        <div className="absolute inset-x-0 top-1/2 h-4 -translate-y-1/2 overflow-hidden rounded-sm">
          {bands.map((b, i) => (
            <div
              key={i}
              className="absolute top-0 h-full"
              style={{
                left: pct(b.from),
                width: `${((b.to - b.from) / domain) * 100}%`,
                background: bandTones[b.tone],
              }}
            />
          ))}
        </div>
        {/* actual value */}
        <div
          className="absolute top-1/2 h-2.5 -translate-y-1/2 rounded-full bg-fg"
          style={{left: 0, width: pct(value)}}
          title={`${formatValue(value)}`}
        />
        {/* target marker */}
        {target != null && (
          <div
            className="absolute top-1/2 h-5 w-[2px] -translate-y-1/2 rounded-full bg-fg"
            style={{left: pct(target)}}
            title={`Target: ${formatValue(target)}`}
          />
        )}
      </div>
      <div className="flex w-20 shrink-0 items-center justify-end gap-2">
        <span className="text-sm font-semibold tabular-nums text-fg">{formatValue(value)}</span>
        {target != null && <Badge tone="neutral" size="sm">{`→ ${formatValue(target)}`}</Badge>}
      </div>
    </div>
  );
}
