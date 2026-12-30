import {useEffect, useRef, useState} from 'react';
import type {ReactNode, RefObject} from 'react';
import {cn} from './cn';

/* Shared internals for the cartesian/arc charts — scales, measurement,
 * series palette, tooltip frame. Not a public component: charts import
 * these helpers, consumers import the charts. */

export interface ChartSeries {
  /** Series name shown in tooltips and legends. */
  name?: string;
  /** Values, one per category/index. */
  data: number[];
  /** Explicit color — CSS color or var(--dt-*). Defaults to --dt-series-N. */
  color?: string;
}

/** Categorical palette — cycles through --dt-series-1…6. */
export function seriesColor(index: number, override?: string): string {
  if (override) return override;
  return `var(--dt-series-${(index % 6) + 1})`;
}

/** Default value formatter — compact above 10k, one decimal under 10. */
export function formatNum(v: number): string {
  const abs = Math.abs(v);
  if (abs >= 10000) return `${(v / 1000).toFixed(abs >= 100000 ? 0 : 1)}k`;
  if (abs >= 100) return v.toFixed(0);
  if (abs >= 10) return v.toFixed(1).replace(/\.0$/, '');
  return v.toFixed(2).replace(/0+$/, '').replace(/\.$/, '');
}

/** "Nice" axis ticks — rounds the domain out to 1/2/5×10ⁿ steps. */
export function niceTicks(min: number, max: number, count = 4): number[] {
  if (!isFinite(min) || !isFinite(max)) return [0, 1];
  if (min === max) {
    min -= 1;
    max += 1;
  }
  const span = max - min;
  const step0 = span / count;
  const mag = Math.pow(10, Math.floor(Math.log10(step0)));
  const norm = step0 / mag;
  const step = (norm >= 5 ? 10 : norm >= 2 ? 5 : norm >= 1 ? 2 : 1) * mag;
  const lo = Math.floor(min / step) * step;
  const hi = Math.ceil(max / step) * step;
  const ticks: number[] = [];
  for (let v = lo; v <= hi + step / 2; v += step) ticks.push(Number(v.toFixed(10)));
  return ticks;
}

export function scaleLinear(domain: [number, number], range: [number, number]): (v: number) => number {
  const [d0, d1] = domain;
  const [r0, r1] = range;
  const span = d1 - d0 || 1;
  return (v) => r0 + ((v - d0) / span) * (r1 - r0);
}

/** Measure an element's content box — charts render at real pixel width. */
export function useMeasure<T extends HTMLElement = HTMLDivElement>(): [RefObject<T | null>, {width: number; height: number}] {
  const ref = useRef<T | null>(null);
  const [size, setSize] = useState({width: 0, height: 0});
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const ro = new ResizeObserver((entries) => {
      const r = entries[0].contentRect;
      setSize({width: r.width, height: r.height});
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, []);
  return [ref, size];
}

export interface TooltipRow {
  color: string;
  label: ReactNode;
  value: ReactNode;
}

/** Floating readout anchored inside a chart's relative container. */
export function ChartTooltip({
  x,
  y,
  title,
  rows,
  className,
}: {
  x: number;
  y: number;
  title?: ReactNode;
  rows: TooltipRow[];
  className?: string;
}) {
  return (
    <div
      className={cn(
        'pointer-events-none absolute z-10 min-w-32 rounded-md border border-border bg-raised px-2.5 py-1.5 text-xs shadow-overlay',
        className,
      )}
      style={{left: x, top: y}}>
      {title != null && <div className="mb-1 font-medium text-fg">{title}</div>}
      <div className="flex flex-col gap-0.5">
        {rows.map((row, i) => (
          <div key={i} className="flex items-center gap-1.5">
            <span className="size-2 shrink-0 rounded-full" style={{background: row.color}} />
            <span className="text-fg-muted">{row.label}</span>
            <span className="ml-auto pl-3 font-medium tabular-nums text-fg">{row.value}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

/** Shared y-axis: tick labels left of the plot + horizontal grid lines. */
export function YAxis({
  ticks,
  y,
  format = formatNum,
  width = 44,
}: {
  ticks: number[];
  y: (v: number) => number;
  format?: (v: number) => string;
  width?: number;
}) {
  return (
    <>
      {ticks.map((t) => (
        <text
          key={t}
          x={width - 8}
          y={y(t) + 3}
          textAnchor="end"
          className="fill-fg-subtle"
          style={{fontSize: 12}}>
          {format(t)}
        </text>
      ))}
    </>
  );
}

/** Shared x-axis category labels — evenly thins a long label list. */
export function XAxisLabels({
  labels,
  x,
  y,
  max = 8,
}: {
  labels: string[];
  x: (i: number) => number;
  y: number;
  max?: number;
}) {
  if (!labels.length) return null;
  const stride = Math.max(1, Math.ceil(labels.length / max));
  return (
    <>
      {labels.map((label, i) =>
        i % stride === 0 || i === labels.length - 1 ? (
          <text
            key={i}
            x={x(i)}
            y={y}
            textAnchor="middle"
            className="fill-fg-subtle"
            style={{fontSize: 12}}>
            {label}
          </text>
        ) : null,
      )}
    </>
  );
}
