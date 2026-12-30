import {useMemo, useState} from 'react';
import type {ReactNode} from 'react';
import {cn} from './cn';
import {
  ChartTooltip,
  formatNum,
  niceTicks,
  scaleLinear,
  seriesColor,
  useMeasure,
  XAxisLabels,
  YAxis,
} from './chart-internals';
import type {ChartSeries} from './chart-internals';
import type {LineChartThreshold} from './line-chart';

export interface AreaChartProps {
  series: ChartSeries[];
  /** Stack series into cumulative areas — default false (overlapping). */
  stacked?: boolean;
  xLabels?: string[];
  height?: number;
  threshold?: LineChartThreshold;
  yTicks?: number;
  tooltip?: boolean;
  formatValue?: (v: number) => string;
  label?: string;
  className?: string;
}

const MARGIN = {top: 12, right: 16, bottom: 26, left: 48} as const;

/** Area chart — single filled series or stacked cumulative areas.
 *  Values arrive as props; nothing fetches. */
export function AreaChart({
  series,
  stacked = false,
  xLabels,
  height = 240,
  threshold,
  yTicks = 4,
  tooltip = true,
  formatValue = formatNum,
  label,
  className,
}: AreaChartProps) {
  const [wrapRef, {width}] = useMeasure<HTMLDivElement>();
  const [hover, setHover] = useState<number | null>(null);

  const n = useMemo(() => Math.max(0, ...series.map((s) => s.data.length)), [series]);
  const domain = useMemo(() => {
    if (!stacked) {
      const all = series.flatMap((s) => s.data);
      return {lo: all.length ? Math.min(0, ...all) : 0, hi: all.length ? Math.max(...all) : 1};
    }
    const totals = Array.from({length: n}, (_, i) => series.reduce((sum, s) => sum + (s.data[i] ?? 0), 0));
    return {lo: 0, hi: totals.length ? Math.max(...totals) : 1};
  }, [series, stacked, n]);

  const {ticks, y} = useMemo(() => {
    const pad = domain.hi > domain.lo ? (domain.hi - domain.lo) * 0.08 : 1;
    const t = niceTicks(domain.lo, domain.hi + pad, yTicks);
    return {ticks: t, y: scaleLinear([t[0], t[t.length - 1]], [height - MARGIN.bottom, MARGIN.top])};
  }, [domain, height, yTicks]);

  const plotW = Math.max(0, width - MARGIN.left - MARGIN.right);
  const plotH = height - MARGIN.top - MARGIN.bottom;
  const x = (i: number) => MARGIN.left + (n <= 1 ? plotW / 2 : (i / (n - 1)) * plotW);

  const areas = useMemo(() => {
    const bottom = stacked ? Array(n).fill(0) : null;
    return series.map((s) => {
      const tops: number[] = [];
      const bots: number[] = [];
      s.data.forEach((v, i) => {
        const cumTop = stacked ? (bottom as number[])[i] + v : v;
        tops.push(cumTop);
        bots.push(stacked ? (bottom as number[])[i] : 0);
        if (stacked) (bottom as number[])[i] = cumTop;
      });
      const line = tops.map((v, i) => `${i === 0 ? 'M' : 'L'}${x(i).toFixed(1)},${y(v).toFixed(1)}`).join(' ');
      // Bottom edge walks right-to-left pairing bot[j] with x(j). Reversing
      // the x positions without reversing the values mirror-flips the edge,
      // which inverts stacked fills into thick overlapping polygons.
      let close = '';
      for (let j = bots.length - 1; j >= 0; j--) close += ` L${x(j).toFixed(1)},${y(bots[j]).toFixed(1)}`;
      return `${line}${close} Z`;
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [series, stacked, n, plotW, ticks, width, height]);

  const lines = useMemo(
    () => {
      // Stacking accumulates across series at each x — the line traces the
      // top edge of its area. (A prefix sum along x here instead compounds
      // every value in the series, blowing past the y domain within a few
      // points and painting a straight runaway line across the page.)
      const acc = Array(n).fill(0) as number[];
      return series.map((s) => {
        const pts = s.data.map((v, i) => {
          const top = (stacked ? acc[i] : 0) + v;
          if (stacked) acc[i] = top;
          return top;
        });
        return pts.map((v, i) => `${i === 0 ? 'M' : 'L'}${x(i).toFixed(1)},${y(v).toFixed(1)}`).join(' ');
      });
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [series, stacked, n, plotW, ticks, width, height],
  );

  const onMove = (e: React.MouseEvent<SVGRectElement>) => {
    if (!tooltip || n === 0) return;
    const rect = (e.currentTarget.ownerSVGElement as SVGSVGElement).getBoundingClientRect();
    const i = Math.round(((e.clientX - rect.left - MARGIN.left) / plotW) * (n - 1));
    setHover(Math.max(0, Math.min(n - 1, i)));
  };

  const hoverX = hover !== null ? x(hover) : 0;
  const tooltipRows =
    hover !== null
      ? series.map((s, si) => ({
          color: seriesColor(si, s.color),
          label: s.name ?? `Series ${si + 1}`,
          value: s.data[hover] !== undefined ? formatValue(s.data[hover]) : '—',
        }))
      : [];

  if (width === 0) return <div ref={wrapRef} className={className} style={{height}} />;

  return (
    <div ref={wrapRef} className={cn('relative', className)} style={{height}}>
      <svg width={width} height={height} role="img" aria-label={label ?? 'Area chart'} className="block overflow-visible">
        {ticks.map((t) => (
          <line key={t} x1={MARGIN.left} x2={width - MARGIN.right} y1={y(t)} y2={y(t)} stroke="var(--dt-border-soft)" strokeWidth={1} />
        ))}
        <YAxis ticks={ticks} y={y} format={formatValue} />

        {threshold && (
          <g>
            <line x1={MARGIN.left} x2={width - MARGIN.right} y1={y(threshold.value)} y2={y(threshold.value)} stroke="var(--dt-warning)" strokeWidth={1.5} strokeDasharray="5 4" />
            {threshold.label && (
              <text x={width - MARGIN.right} y={y(threshold.value) - 4} textAnchor="end" style={{fontSize: 12}} className="fill-warning-text">
                {threshold.label}
              </text>
            )}
          </g>
        )}

        {areas.map((d, si) => (
          <path key={`a${si}`} d={d} fill={seriesColor(si, series[si].color)} fillOpacity={stacked ? 0.28 : 0.14} />
        ))}
        {lines.map((d, si) => (
          <path key={`l${si}`} d={d} fill="none" stroke={seriesColor(si, series[si].color)} strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
        ))}

        {hover !== null && (
          <line x1={hoverX} x2={hoverX} y1={MARGIN.top} y2={height - MARGIN.bottom} stroke="var(--dt-border)" strokeWidth={1} />
        )}

        <XAxisLabels labels={xLabels ?? []} x={x} y={height - 8} />

        {tooltip && n > 0 && (
          <rect x={MARGIN.left} y={MARGIN.top} width={plotW} height={plotH} fill="transparent" onMouseMove={onMove} onMouseLeave={() => setHover(null)} />
        )}
      </svg>
      {tooltip && hover !== null && (
        <ChartTooltip
          x={Math.min(Math.max(hoverX + 10, 0), Math.max(0, width - 140))}
          y={8}
          title={xLabels?.[hover] ?? `Point ${hover + 1}`}
          rows={tooltipRows}
        />
      )}
    </div>
  );
}
