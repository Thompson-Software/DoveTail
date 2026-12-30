import {useMemo, useRef, useState} from 'react';
import type {ReactNode} from 'react';
import {cn} from './cn';
import {ChartTooltip, formatNum} from './chart-internals';

export interface ActivityHeatmapProps {
  /** Intensity grid — array of weeks, each an array of 7 day values.
   *  Values are normalized against the max; negative values clamp to 0. */
  data: number[][];
  /** Month markers aligned to week indexes, e.g. {week: 4, label: 'Mar'}. */
  months?: {week: number; label: string}[];
  /** Cell size in px — default 11. */
  cellSize?: number;
  /** Day labels on the left — default true (Mon/Wed/Fri). */
  dayLabels?: boolean;
  /** Less→More legend — default true. */
  legend?: boolean;
  tooltip?: boolean;
  formatValue?: (v: number) => string;
  /** Called with the hovered cell's week/day indexes. */
  onHover?: (week: number, day: number, value: number | undefined) => void;
  className?: string;
}

const DAY_LABELS = ['Mon', '', 'Wed', '', 'Fri', '', ''];

function cellColor(level: number): string {
  // one accent hue, five steps — level 0 stays a neutral surface tint
  if (level <= 0) return 'var(--dt-muted)';
  const pct = [18, 38, 60, 82, 100][Math.min(level, 4) - 1] ?? 100;
  return `color-mix(in srgb, var(--dt-accent) ${pct}%, var(--dt-surface))`;
}

/** Year-of-days activity grid — GitHub-style weeks × days heatmap with
 *  single-hue intensity. Values arrive as props; nothing fetches. */
export function ActivityHeatmap({
  data,
  months,
  cellSize = 11,
  dayLabels = true,
  legend = true,
  tooltip = true,
  formatValue = formatNum,
  onHover,
  className,
}: ActivityHeatmapProps) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const [hover, setHover] = useState<{w: number; d: number} | null>(null);

  const max = useMemo(() => Math.max(0, ...data.flatMap((w) => w)), [data]);
  const level = (v: number | undefined) => {
    if (v == null || v <= 0 || max <= 0) return 0;
    return Math.min(4, Math.max(1, Math.ceil((v / max) * 4)));
  };

  const gap = 2;
  const labelW = dayLabels ? 22 : 0;

  const onMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = wrapRef.current?.getBoundingClientRect();
    if (!rect) return;
    const x = e.clientX - rect.left - labelW;
    const y = e.clientY - rect.top - (months && months.length > 0 ? cellSize + gap : 0);
    const w = Math.floor(x / (cellSize + gap));
    const d = Math.floor(y / (cellSize + gap));
    if (w < 0 || w >= data.length || d < 0 || d > 6) {
      setHover(null);
      return;
    }
    setHover({w, d});
    onHover?.(w, d, data[w]?.[d]);
  };

  const hoverVal = hover ? data[hover.w]?.[hover.d] : undefined;

  return (
    <div className={cn('max-w-full overflow-x-auto', className)}>
    <div ref={wrapRef} className="relative inline-block" onMouseMove={onMove} onMouseLeave={() => setHover(null)}>
      {/* month markers — one slot per week column, same pitch as the grid */}
      {months && months.length > 0 && (
        <div className="flex" style={{gap, paddingLeft: labelW, height: cellSize + gap}}>
          {data.map((_, wi) => {
            const m = months.find((mm) => mm.week === wi);
            return (
              <span
                key={wi}
                className="overflow-visible whitespace-nowrap text-xs leading-none text-fg-subtle"
                style={{width: cellSize}}>
                {m?.label ?? ''}
              </span>
            );
          })}
        </div>
      )}
      <div className="flex" style={{gap, paddingLeft: dayLabels ? undefined : 0}}>
        {dayLabels && (
          <div className="flex flex-col" style={{gap, width: labelW}}>
            {DAY_LABELS.map((d, i) => (
              <span key={i} className="flex items-center text-xs leading-none text-fg-subtle" style={{height: cellSize}}>
                {d}
              </span>
            ))}
          </div>
        )}
        <div className="flex" style={{gap}}>
          {data.map((week, wi) => (
            <div key={wi} className="flex flex-col" style={{gap}}>
              {Array.from({length: 7}, (_, di) => {
                const v = week[di];
                const lv = level(v);
                const isHover = hover?.w === wi && hover?.d === di;
                return (
                  <div
                    key={di}
                    className="rounded-[2px] transition-transform motion-reduce:transition-none"
                    style={{
                      width: cellSize,
                      height: cellSize,
                      background: cellColor(lv),
                      outline: isHover ? '1.5px solid var(--dt-accent)' : undefined,
                      outlineOffset: 1,
                    }}
                  />
                );
              })}
            </div>
          ))}
        </div>
      </div>
      {legend && (
        <div className="mt-2 flex items-center justify-end gap-1 text-xs text-fg-subtle">
          <span>Less</span>
          {[0, 1, 2, 3, 4].map((l) => (
            <span key={l} className="rounded-[2px]" style={{width: cellSize, height: cellSize, background: cellColor(l)}} />
          ))}
          <span>More</span>
        </div>
      )}
      {tooltip && hover && (
        <ChartTooltip
          x={labelW + hover.w * (cellSize + gap) + cellSize + 6}
          y={(months && months.length > 0 ? cellSize + gap : 0) + hover.d * (cellSize + gap)}
          title={hoverVal != null ? `${formatValue(hoverVal)} events` : 'No activity'}
          rows={[
            {color: cellColor(level(hoverVal)), label: 'Week', value: hover.w + 1},
            {color: cellColor(level(hoverVal)), label: 'Day', value: ['Mon','Tue','Wed','Thu','Fri','Sat','Sun'][hover.d]},
          ]}
        />
      )}
    </div>
    </div>
  );
}
