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

export interface BarChartProps {
  series: ChartSeries[];
  /** Category labels — one per index. */
  xLabels?: string[];
  /** Stack series within each category — default grouped. */
  stacked?: boolean;
  /** Horizontal bars — categories on y, values on x. */
  horizontal?: boolean;
  height?: number;
  /** Print each bar's value — vertical charts only. */
  showValues?: boolean;
  /** Value-axis tick count — default 4. */
  valueTicks?: number;
  tooltip?: boolean;
  formatValue?: (v: number) => string;
  label?: string;
  className?: string;
}

const VMARGIN = {top: 12, right: 16, bottom: 26, left: 48} as const;
const HROW = 30;

/** Bar chart — grouped or stacked, vertical or horizontal. Values arrive as
 *  props; nothing fetches. */
export function BarChart({
  series,
  xLabels,
  stacked = false,
  horizontal = false,
  height = 240,
  showValues = false,
  valueTicks = 4,
  tooltip = true,
  formatValue = formatNum,
  label,
  className,
}: BarChartProps) {
  const [wrapRef, {width}] = useMeasure<HTMLDivElement>();
  const [hover, setHover] = useState<number | null>(null);

  const n = useMemo(() => Math.max(0, ...series.map((s) => s.data.length)), [series]);
  const sCount = series.length;

  const totals = useMemo(() => {
    if (horizontal) {
      const maxPerCat = Array.from({length: n}, (_, i) =>
        stacked ? series.reduce((sum, s) => sum + (s.data[i] ?? 0), 0) : Math.max(0, ...series.map((s) => s.data[i] ?? 0)),
      );
      const lo = Math.min(0, ...maxPerCat);
      const hi = Math.max(...maxPerCat, 1);
      return {lo, hi};
    }
    const all = series.flatMap((s) => s.data);
    const lo = all.length ? Math.min(0, ...all) : 0;
    const hi = all.length ? Math.max(...all) : 1;
    return {lo, hi};
  }, [series, stacked, n, horizontal]);

  const h = horizontal ? Math.max(120, n * HROW + VMARGIN.top + VMARGIN.bottom + 20) : height;

  const {ticks, scale} = useMemo(() => {
    const pad = totals.hi > totals.lo ? (totals.hi - totals.lo) * 0.08 : 1;
    const t = niceTicks(totals.lo, totals.hi + pad, valueTicks);
    if (horizontal) {
      return {
        ticks: t,
        scale: scaleLinear([t[0], t[t.length - 1]], [VMARGIN.left, width - VMARGIN.right]),
      };
    }
    return {
      ticks: t,
      scale: scaleLinear([t[0], t[t.length - 1]], [h - VMARGIN.bottom, VMARGIN.top]),
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [totals, width, h, valueTicks]);

  const zero = scale(Math.max(totals.lo, Math.min(0, totals.hi)));

  /* ---- vertical layout ---- */
  const plotW = Math.max(0, width - VMARGIN.left - VMARGIN.right);
  const band = n > 0 ? plotW / n : 0;
  const groupW = band * 0.72;
  const barW = stacked ? groupW : groupW / Math.max(1, sCount);
  const catX = (i: number) => VMARGIN.left + i * band + (band - groupW) / 2;

  /* ---- horizontal layout ---- */
  const hBand = n > 0 ? (h - VMARGIN.top - VMARGIN.bottom - 20) / n : 0;
  const hBarH = Math.min(18, hBand * 0.62);
  const catY = (i: number) => VMARGIN.top + 10 + i * hBand + (hBand - hBarH) / 2;
  const sliceH = hBarH / Math.max(1, sCount);

  const bars: ReactNode[] = [];
  for (let i = 0; i < n; i++) {
    if (horizontal) {
      let offset = 0;
      series.forEach((s, si) => {
        const v = s.data[i] ?? 0;
        const xa = scale(offset);
        const xb = scale(offset + v);
        bars.push(
          <rect
            key={`${i}-${si}`}
            x={Math.min(xa, xb)}
            y={catY(i) + (stacked ? 0 : si * sliceH)}
            width={Math.max(Math.abs(xb - xa), v !== 0 ? 1 : 0)}
            height={stacked ? hBarH : sliceH * 0.88}
            rx={2}
            fill={seriesColor(si, s.color)}
            opacity={hover === null || hover === i ? 1 : 0.35}
          />,
        );
        offset += v;
      });
    } else {
      const gx = catX(i);
      if (stacked) {
        let acc = 0;
        series.forEach((s, si) => {
          const v = s.data[i] ?? 0;
          const yTop = scale(acc + v);
          const yBot = scale(acc);
          bars.push(
            <rect
              key={`${i}-${si}`}
              x={gx}
              y={Math.min(yTop, yBot)}
              width={groupW}
              height={Math.max(Math.abs(yBot - yTop), v !== 0 ? 1 : 0)}
              fill={seriesColor(si, s.color)}
              opacity={hover === null || hover === i ? 1 : 0.35}
            />,
          );
          acc += v;
        });
      } else {
        series.forEach((s, si) => {
          const v = s.data[i] ?? 0;
          const yTop = scale(v);
          bars.push(
            <rect
              key={`${i}-${si}`}
              x={gx + si * barW}
              y={Math.min(yTop, zero)}
              width={barW * 0.86}
              height={Math.max(Math.abs(zero - yTop), v !== 0 ? 1 : 0)}
              rx={2}
              fill={seriesColor(si, s.color)}
              opacity={hover === null || hover === i ? 1 : 0.35}
            />,
          );
          if (showValues && v !== 0) {
            bars.push(
              <text
                key={`v${i}-${si}`}
                x={gx + si * barW + (barW * 0.86) / 2}
                y={(v >= 0 ? Math.min(yTop, zero) : Math.max(yTop, zero)) + (v >= 0 ? -4 : 12)}
                textAnchor="middle"
                style={{fontSize: 12}}
                className="fill-fg-subtle">
                {formatValue(v)}
              </text>,
            );
          }
        });
      }
    }
  }

  /* hover: nearest category index */
  const onMove = (e: React.MouseEvent<SVGRectElement>) => {
    if (!tooltip || n === 0) return;
    const rect = (e.currentTarget.ownerSVGElement as SVGSVGElement).getBoundingClientRect();
    const mx = e.clientX - rect.left;
    const my = e.clientY - rect.top;
    let i: number;
    if (horizontal) {
      i = Math.floor((my - VMARGIN.top - 10) / hBand);
    } else {
      i = Math.floor((mx - VMARGIN.left) / band);
    }
    setHover(Math.max(0, Math.min(n - 1, i)));
  };

  const tooltipRows =
    hover !== null
      ? series.map((s, si) => ({
          color: seriesColor(si, s.color),
          label: s.name ?? `Series ${si + 1}`,
          value: s.data[hover] !== undefined ? formatValue(s.data[hover]) : '—',
        }))
      : [];
  const tooltipX = horizontal ? (hover !== null ? scale(totals.hi) + 8 : 0) : hover !== null ? VMARGIN.left + hover * band + band / 2 : 0;
  const tooltipY = horizontal && hover !== null ? catY(hover) : 8;

  if (width === 0) return <div ref={wrapRef} className={className} style={{height: h}} />;

  return (
    <div ref={wrapRef} className={cn('relative', className)} style={{height: h}}>
      <svg width={width} height={h} role="img" aria-label={label ?? 'Bar chart'} className="block overflow-visible">
        {/* grid */}
        {ticks.map((t) =>
          horizontal ? (
            <line key={t} x1={scale(t)} x2={scale(t)} y1={VMARGIN.top} y2={h - VMARGIN.bottom - 14} stroke="var(--dt-border-soft)" strokeWidth={1} />
          ) : (
            <line key={t} x1={VMARGIN.left} x2={width - VMARGIN.right} y1={scale(t)} y2={scale(t)} stroke="var(--dt-border-soft)" strokeWidth={1} />
          ),
        )}
        {/* axes */}
        {horizontal ? (
          <>
            {ticks.map((t) => (
              <text key={t} x={scale(t)} y={h - 8} textAnchor="middle" style={{fontSize: 12}} className="fill-fg-subtle">
                {formatValue(t)}
              </text>
            ))}
            {xLabels?.map((l, i) => (
              <text key={i} x={VMARGIN.left - 8} y={catY(i) + hBarH / 2 + 3} textAnchor="end" style={{fontSize: 12}} className="fill-fg-subtle">
                {l}
              </text>
            ))}
          </>
        ) : (
          <>
            <YAxis ticks={ticks} y={scale} format={formatValue} />
            {/* zero baseline */}
            <line x1={VMARGIN.left} x2={width - VMARGIN.right} y1={zero} y2={zero} stroke="var(--dt-border)" strokeWidth={1} />
            <XAxisLabels labels={xLabels ?? []} x={(i) => VMARGIN.left + i * band + band / 2} y={h - 8} />
          </>
        )}

        {bars}

        {tooltip && n > 0 && (
          <rect
            x={VMARGIN.left}
            y={VMARGIN.top}
            width={horizontal ? width - VMARGIN.left - VMARGIN.right : plotW}
            height={horizontal ? h - VMARGIN.top - VMARGIN.bottom - 14 : h - VMARGIN.top - VMARGIN.bottom}
            fill="transparent"
            onMouseMove={onMove}
            onMouseLeave={() => setHover(null)}
          />
        )}
      </svg>
      {tooltip && hover !== null && (
        <ChartTooltip
          x={Math.min(Math.max(tooltipX + 10, 0), Math.max(0, width - 150))}
          y={tooltipY}
          title={xLabels?.[hover] ?? `Group ${hover + 1}`}
          rows={tooltipRows}
        />
      )}
    </div>
  );
}
