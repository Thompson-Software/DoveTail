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

export interface LineChartThreshold {
  value: number;
  label?: string;
}

export interface LineChartProps {
  series: ChartSeries[];
  /** Category labels along x — one per data index. */
  xLabels?: string[];
  height?: number;
  /** Draw circles at each point — defaults on for a single series. */
  showPoints?: boolean;
  /** Horizontal reference line, e.g. an SLA floor. */
  threshold?: LineChartThreshold;
  /** Y-axis tick count — default 4. */
  yTicks?: number;
  /** Hover tooltip — default true. */
  tooltip?: boolean;
  formatValue?: (v: number) => string;
  /** Accessible summary. */
  label?: string;
  className?: string;
}

const MARGIN = {top: 12, right: 16, bottom: 26, left: 48} as const;

/** Multi-series line chart — optional points, threshold line, hover tooltip.
 *  Values arrive as props; the chart renders state, it does not fetch. */
export function LineChart({
  series,
  xLabels,
  height = 240,
  showPoints,
  threshold,
  yTicks = 4,
  tooltip = true,
  formatValue = formatNum,
  label,
  className,
}: LineChartProps) {
  const [wrapRef, {width}] = useMeasure<HTMLDivElement>();
  const [hover, setHover] = useState<number | null>(null);

  const n = useMemo(() => Math.max(0, ...series.map((s) => s.data.length)), [series]);
  const all = useMemo(() => series.flatMap((s) => s.data), [series]);

  const {ticks, y, plot} = useMemo(() => {
    const lo = all.length ? Math.min(0, ...all) : 0;
    const hi = all.length ? Math.max(...all) : 1;
    const pad = hi > lo ? (hi - lo) * 0.08 : 1;
    const t = niceTicks(lo, hi + pad, yTicks);
    const yScale = scaleLinear([t[0], t[t.length - 1]], [height - MARGIN.bottom, MARGIN.top]);
    return {
      ticks: t,
      y: yScale,
      plot: {w: Math.max(0, width - MARGIN.left - MARGIN.right), h: height - MARGIN.top - MARGIN.bottom},
    };
  }, [all, height, width, yTicks]);

  const x = (i: number) => MARGIN.left + (n <= 1 ? plot.w / 2 : (i / (n - 1)) * plot.w);

  const paths = useMemo(
    () =>
      series.map((s) =>
        s.data
          .map((v, i) => `${i === 0 ? 'M' : 'L'}${x(i).toFixed(1)},${y(v).toFixed(1)}`)
          .join(' '),
      ),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [series, n, plot.w, ticks],
  );

  const points = showPoints ?? series.length === 1;

  const onMove = (e: React.MouseEvent<SVGRectElement>) => {
    if (!tooltip || n === 0) return;
    const rect = (e.currentTarget.ownerSVGElement as SVGSVGElement).getBoundingClientRect();
    const mx = e.clientX - rect.left;
    const i = Math.round(((mx - MARGIN.left) / plot.w) * (n - 1));
    setHover(Math.max(0, Math.min(n - 1, i)));
  };

  const hoverX = hover !== null ? x(hover) : 0;
  const tooltipRows: {color: string; label: ReactNode; value: ReactNode}[] =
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
      <svg width={width} height={height} role="img" aria-label={label ?? 'Line chart'} className="block overflow-visible">
        {/* grid + y axis */}
        {ticks.map((t) => (
          <g key={t}>
            <line x1={MARGIN.left} x2={width - MARGIN.right} y1={y(t)} y2={y(t)} stroke="var(--dt-border-soft)" strokeWidth={1} />
          </g>
        ))}
        <YAxis ticks={ticks} y={y} format={formatValue} />

        {/* threshold */}
        {threshold && (
          <g>
            <line
              x1={MARGIN.left}
              x2={width - MARGIN.right}
              y1={y(threshold.value)}
              y2={y(threshold.value)}
              stroke="var(--dt-warning)"
              strokeWidth={1.5}
              strokeDasharray="5 4"
            />
            {threshold.label && (
              <text x={width - MARGIN.right} y={y(threshold.value) - 4} textAnchor="end" style={{fontSize: 12}} className="fill-warning-text">
                {threshold.label}
              </text>
            )}
          </g>
        )}

        {/* series */}
        {paths.map((d, si) => {
          const color = seriesColor(si, series[si].color);
          return (
            <g key={si}>
              <path d={d} fill="none" stroke={color} strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
              {points &&
                series[si].data.map((v, i) => (
                  <circle key={i} cx={x(i)} cy={y(v)} r={2.5} fill={color}>
                    {tooltip && hover === i && <title>{`${series[si].name ?? `Series ${si + 1}`}: ${formatValue(v)}`}</title>}
                  </circle>
                ))}
            </g>
          );
        })}

        {/* hover guide */}
        {hover !== null && (
          <line x1={hoverX} x2={hoverX} y1={MARGIN.top} y2={height - MARGIN.bottom} stroke="var(--dt-border)" strokeWidth={1} />
        )}

        <XAxisLabels labels={xLabels ?? []} x={x} y={height - 8} />

        {tooltip && n > 0 && (
          <rect
            x={MARGIN.left}
            y={MARGIN.top}
            width={plot.w}
            height={plot.h}
            fill="transparent"
            onMouseMove={onMove}
            onMouseLeave={() => setHover(null)}
          />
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
