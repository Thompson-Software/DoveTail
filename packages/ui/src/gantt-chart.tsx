import {useMemo} from 'react';
import type {ReactNode} from 'react';
import {cn} from './cn';

export interface GanttTask {
  id: string;
  label: ReactNode;
  start: Date;
  end: Date;
  /** 0–1 completion — the fill inside the bar. */
  progress?: number;
  tone?: 'accent' | 'success' | 'warning' | 'danger' | 'info' | 'neutral';
  /** Ids of tasks this one depends on — elbow connectors drawn end→start. */
  dependsOn?: string[];
}

export interface GanttChartProps {
  tasks: GanttTask[];
  /** Window start/end — defaults to a small pad around the task span. */
  windowStart?: Date;
  windowEnd?: Date;
  /** Row height px — default 36. */
  rowHeight?: number;
  className?: string;
}

// Base tone tokens, not -strong: -strong exists only for accent/danger (the
// filled-surface pairs), so bg-success-strong & friends generate no CSS at
// all and the fill silently renders transparent. Same convention as UsageMeter.
const toneBar: Record<NonNullable<GanttTask['tone']>, string> = {
  accent: 'bg-accent',
  success: 'bg-success',
  warning: 'bg-warning',
  danger: 'bg-danger',
  info: 'bg-info',
  neutral: 'bg-fg-subtle',
};

const toneTrack: Record<NonNullable<GanttTask['tone']>, string> = {
  accent: 'bg-accent-soft',
  success: 'bg-success-soft',
  warning: 'bg-warning-soft',
  danger: 'bg-danger-soft',
  info: 'bg-info-soft',
  neutral: 'bg-muted',
};

const DAY = 86400000;

function monthTicks(start: Date, end: Date): {label: string; at: Date}[] {
  const ticks: {label: string; at: Date}[] = [];
  const d = new Date(start.getFullYear(), start.getMonth(), 1);
  while (d <= end) {
    ticks.push({label: d.toLocaleDateString(undefined, {month: 'short'}), at: new Date(d)});
    d.setMonth(d.getMonth() + 1);
  }
  return ticks;
}

/** Bars on a time axis — progress fills, a today line, and optional elbow
 *  connectors for dependencies. Read-only: scheduling edits belong elsewhere. */
export function GanttChart({tasks, windowStart, windowEnd, rowHeight = 36, className}: GanttChartProps) {
  const {start, end} = useMemo(() => {
    if (windowStart && windowEnd) return {start: windowStart, end: windowEnd};
    const times = tasks.flatMap((t) => [t.start.getTime(), t.end.getTime()]);
    const min = Math.min(...times), max = Math.max(...times);
    return {
      start: windowStart ?? new Date(min - 3 * DAY),
      end: windowEnd ?? new Date(max + 3 * DAY),
    };
  }, [tasks, windowStart, windowEnd]);

  const span = end.getTime() - start.getTime();
  const pct = (d: Date) => ((d.getTime() - start.getTime()) / span) * 100;
  const ticks = monthTicks(start, end);
  const today = new Date();
  const todayPct = today >= start && today <= end ? pct(today) : null;
  const taskIndex = new Map(tasks.map((t, i) => [t.id, i]));

  return (
    <div className={cn('overflow-x-auto', className)}>
      <div className="min-w-lg">
        {/* axis */}
        <div className="relative mb-1 flex border-b border-border-soft pb-1">
          <div className="w-40 shrink-0" />
          <div className="relative flex-1">
            {ticks.map((tick, i) => (
              <span
                key={i}
                className="absolute text-xs text-fg-subtle"
                style={{left: `${pct(tick.at)}%`}}>
                {tick.label}
              </span>
            ))}
            <span className="invisible">M</span>
          </div>
        </div>
        {/* rows */}
        <div className="relative">
          {/* lane overlay — shares the lanes' coordinate space (everything
              right of the 10rem label column), so children position by plain
              percent with no calc multiplication */}
          <div aria-hidden="true" className="pointer-events-none absolute inset-y-0 z-10" style={{left: '10rem', width: 'calc(100% - 10rem)'}}>
            {todayPct != null && (
              <div className="absolute inset-y-0 w-px bg-danger" style={{left: `${todayPct}%`}} />
            )}
          </div>
          {/* dependency connectors — h-full is required, not decorative: an svg
              is a replaced element, so auto height ignores inset-y-0 and falls
              back to the viewBox aspect ratio, stretching the connector grid
              several times taller than the rows and spilling strokes below */}
          <svg
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 z-0 h-full"
            style={{left: '10rem', width: 'calc(100% - 10rem)'}}
            viewBox={`0 0 100 ${tasks.length * rowHeight}`}
            preserveAspectRatio="none">
            {tasks.flatMap((task) =>
              (task.dependsOn ?? []).map((depId) => {
                const fromIdx = taskIndex.get(depId);
                const toIdx = taskIndex.get(task.id);
                if (fromIdx == null || toIdx == null) return null;
                const from = tasks[fromIdx], to = task;
                const x1 = pct(from.end), x2 = pct(to.start);
                const y1 = fromIdx * rowHeight + rowHeight / 2;
                const y2 = toIdx * rowHeight + rowHeight / 2;
                const midX = (x1 + x2) / 2;
                return (
                  <path
                    key={`${depId}-${task.id}`}
                    d={`M ${x1} ${y1} H ${midX} V ${y2} H ${x2}`}
                    fill="none"
                    stroke="var(--dt-border)"
                    strokeWidth="1.5"
                    vectorEffect="non-scaling-stroke"
                  />
                );
              }),
            )}
          </svg>
          {tasks.map((task) => {
            const left = pct(task.start);
            const width = Math.max(0.5, pct(task.end) - left);
            return (
              <div key={task.id} className="flex items-center" style={{height: rowHeight}}>
                <div className="w-40 shrink-0 truncate pr-3 text-sm text-fg">{task.label}</div>
                <div className="relative flex-1 self-stretch">
                  <div
                    role="img"
                    aria-label={`${typeof task.label === 'string' ? task.label : 'Task'} — ${task.start.toLocaleDateString()} to ${task.end.toLocaleDateString()}${task.progress != null ? `, ${Math.round(task.progress * 100)}% complete` : ''}`}
                    className={cn('absolute top-1/2 h-4 -translate-y-1/2 overflow-hidden rounded-full', toneTrack[task.tone ?? 'accent'])}
                    style={{left: `${left}%`, width: `${width}%`}}>
                    {task.progress != null && task.progress > 0 && (
                      <div
                        className={cn('h-full rounded-full', toneBar[task.tone ?? 'accent'])}
                        style={{width: `${Math.min(100, task.progress * 100)}%`}}
                      />
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
