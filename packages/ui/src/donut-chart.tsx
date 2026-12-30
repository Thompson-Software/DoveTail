import {useMemo, useRef, useState} from 'react';
import type {ReactNode} from 'react';
import {cn} from './cn';
import {ChartTooltip, formatNum, seriesColor} from './chart-internals';

export interface DonutSegment {
  label: string;
  value: number;
  /** Explicit color — defaults to --dt-series-N by position. */
  color?: string;
}

export interface DonutChartProps {
  segments: DonutSegment[];
  /** Overall diameter in px — default 180. */
  size?: number;
  /** Ring thickness in px — default 26. */
  thickness?: number;
  /** Big metric in the hole. */
  centerValue?: ReactNode;
  /** Caption under the center metric. */
  centerLabel?: ReactNode;
  /** Color-dot legend under the ring — default true. */
  legend?: boolean;
  tooltip?: boolean;
  formatValue?: (v: number) => string;
  /** Accessible summary. */
  label?: string;
  className?: string;
}

const GAP = 2;

/** Donut chart — segments with a center metric slot and legend. Values arrive
 *  as props; nothing fetches. */
export function DonutChart({
  segments,
  size = 180,
  thickness = 26,
  centerValue,
  centerLabel,
  legend = true,
  tooltip = true,
  formatValue = formatNum,
  label,
  className,
}: DonutChartProps) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const [hover, setHover] = useState<number | null>(null);

  const total = useMemo(() => segments.reduce((s, g) => s + Math.max(0, g.value), 0), [segments]);
  const r = (size - thickness) / 2;
  const c = 2 * Math.PI * r;

  const arcs = useMemo(() => {
    let acc = 0;
    return segments.map((seg, i) => {
      const frac = total > 0 ? Math.max(0, seg.value) / total : 0;
      const len = frac * c;
      const offset = acc * c + GAP / 2;
      acc += frac;
      return {i, len: Math.max(len - GAP, 0.5), offset, frac};
    });
  }, [segments, total, c]);

  const onMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!tooltip) return;
    const rect = wrapRef.current?.getBoundingClientRect();
    if (!rect) return;
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + size / 2;
    const dx = e.clientX - cx;
    const dy = e.clientY - cy;
    const dist = Math.hypot(dx, dy);
    const mid = r;
    if (dist < mid - thickness / 2 - 4 || dist > mid + thickness / 2 + 4) {
      setHover(null);
      return;
    }
    let ang = Math.atan2(dy, dx) + Math.PI / 2; // 0 = top, clockwise
    if (ang < 0) ang += Math.PI * 2;
    const frac = ang / (Math.PI * 2);
    // find segment containing cumulative fraction
    let acc = 0;
    let idx: number | null = null;
    for (const a of arcs) {
      if (frac >= acc && frac < acc + a.frac) {
        idx = a.i;
        break;
      }
      acc += a.frac;
    }
    setHover(idx);
  };

  const hoverSeg = hover !== null ? segments[hover] : null;
  const tooltipPos = wrapRef.current
    ? (() => {
        const rect = wrapRef.current.getBoundingClientRect();
        return {x: 8, y: rect.height - 8};
      })()
    : {x: 8, y: 8};

  return (
    <div ref={wrapRef} className={cn('relative inline-flex flex-col items-center gap-3', className)} onMouseMove={onMove} onMouseLeave={() => setHover(null)}>
      <div className="relative" style={{width: size, height: size}}>
        <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} role="img" aria-label={label ?? 'Donut chart'} className="-rotate-90">
          {/* track */}
          <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke="var(--dt-muted)" strokeWidth={thickness} />
          {arcs.map((a) => (
            <circle
              key={a.i}
              cx={size / 2}
              cy={size / 2}
              r={r}
              fill="none"
              stroke={seriesColor(a.i, segments[a.i].color)}
              strokeWidth={thickness}
              strokeDasharray={`${a.len} ${c - a.len}`}
              strokeDashoffset={-a.offset}
              opacity={hover === null || hover === a.i ? 1 : 0.3}
              className="transition-opacity motion-reduce:transition-none"
            />
          ))}
        </svg>
        {(centerValue != null || centerLabel != null) && (
          <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
            <span className="text-xl font-semibold tabular-nums text-fg">{centerValue}</span>
            {centerLabel && <span className="text-xs text-fg-muted">{centerLabel}</span>}
          </div>
        )}
      </div>
      {legend && (
        <ul className="flex flex-wrap items-center justify-center gap-x-4 gap-y-1">
          {segments.map((seg, i) => (
            <li key={i} className="flex items-center gap-1.5 text-xs text-fg-muted">
              <span className="size-2 shrink-0 rounded-full" style={{background: seriesColor(i, seg.color)}} />
              <span>{seg.label}</span>
              <span className="tabular-nums text-fg-subtle">{formatValue(seg.value)}</span>
            </li>
          ))}
        </ul>
      )}
      {tooltip && hoverSeg && (
        <ChartTooltip
          x={tooltipPos.x}
          y={tooltipPos.y}
          title={hoverSeg.label}
          rows={[
            {
              color: seriesColor(hover ?? 0, hoverSeg.color),
              label: 'Share',
              value: total > 0 ? `${((Math.max(0, hoverSeg.value) / total) * 100).toFixed(1)}%` : '—',
            },
            {color: seriesColor(hover ?? 0, hoverSeg.color), label: 'Value', value: formatValue(hoverSeg.value)},
          ]}
        />
      )}
    </div>
  );
}
