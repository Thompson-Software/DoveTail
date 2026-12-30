import {useRef, useState} from 'react';
import type {ReactNode} from 'react';
import {cn} from './cn';
import {ChartTooltip} from './chart-internals';

export type UptimeStatus = 'up' | 'degraded' | 'down' | 'unknown';

export interface UptimeDay {
  status: UptimeStatus;
  /** Tooltip/aria label, e.g. "Dec 28 — up". */
  label?: string;
}

export interface UptimeBarsProps {
  /** One entry per day — typically ~90. */
  days: UptimeDay[];
  /** Month/version markers under the strip, e.g. {index: 0, label: 'Sep'}. */
  markers?: {index: number; label: string}[];
  /** Status legend — default true. */
  legend?: boolean;
  className?: string;
}

const statusColor: Record<UptimeStatus, string> = {
  up: 'var(--dt-success)',
  degraded: 'var(--dt-warning)',
  down: 'var(--dt-danger)',
  unknown: 'var(--dt-track)',
};

const statusLabel: Record<UptimeStatus, string> = {
  up: 'Up',
  degraded: 'Degraded',
  down: 'Down',
  unknown: 'Unknown',
};

/** Service-status strip — one bar per day, ~90 days wide. Values arrive as
 *  props; nothing polls. */
export function UptimeBars({days, markers, legend = true, className}: UptimeBarsProps) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const [hover, setHover] = useState<number | null>(null);

  const onMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = wrapRef.current?.getBoundingClientRect();
    if (!rect || days.length === 0) return;
    const i = Math.floor(((e.clientX - rect.left) / rect.width) * days.length);
    setHover(Math.max(0, Math.min(days.length - 1, i)));
  };

  const hoverDay = hover !== null ? days[hover] : null;

  return (
    <div ref={wrapRef} className={cn('relative', className)} onMouseMove={onMove} onMouseLeave={() => setHover(null)}>
      <div className="flex gap-[2px]" role="img" aria-label={`Uptime: ${days.filter((d) => d.status === 'up').length} of ${days.length} days up`}>
        {days.map((day, i) => (
          <div
            key={i}
            className="h-8 min-w-0 flex-1 rounded-[2px] transition-opacity motion-reduce:transition-none"
            style={{background: statusColor[day.status], opacity: hover === null || hover === i ? 1 : 0.45}}
          />
        ))}
      </div>
      {markers && markers.length > 0 && (
        <div className="relative mt-1 h-4">
          {markers.map((m, i) => (
            <span
              key={i}
              className="absolute text-xs text-fg-subtle"
              style={{left: `${(m.index / Math.max(1, days.length)) * 100}%`}}>
              {m.label}
            </span>
          ))}
        </div>
      )}
      {legend && (
        <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1">
          {(Object.keys(statusLabel) as UptimeStatus[]).map((s) => (
            <span key={s} className="flex items-center gap-1.5 text-xs text-fg-muted">
              <span className="size-2 rounded-[2px]" style={{background: statusColor[s]}} />
              {statusLabel[s]}
            </span>
          ))}
        </div>
      )}
      {hoverDay && hover !== null && (
        <ChartTooltip
          x={8}
          y={8}
          title={hoverDay.label ?? `Day ${hover + 1}`}
          rows={[{color: statusColor[hoverDay.status], label: 'Status', value: statusLabel[hoverDay.status]}]}
        />
      )}
    </div>
  );
}
