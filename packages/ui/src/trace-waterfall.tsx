import {useMemo, useState} from 'react';
import type {ReactNode} from 'react';
import {cn} from './cn';
import {Badge} from './badge';
import type {BadgeTone} from './badge';

export type SpanStatus = 'running' | 'done' | 'error';

export interface TraceSpan {
  id: string;
  label: ReactNode;
  /** Offset from trace start, in ms. */
  start: number;
  /** Length, in ms. */
  duration: number;
  /** Nesting depth for label indentation — pass a flattened span tree. */
  depth?: number;
  status?: SpanStatus;
  /** Content for the detail panel when this span is selected. */
  detail?: ReactNode;
}

export interface TraceWaterfallProps {
  spans: TraceSpan[];
  /** Total trace duration in ms — sets the time axis. Defaults to the latest span end. */
  totalDuration?: number;
  /** Controlled selection — pass with onSelect. */
  selectedId?: string;
  onSelect?: (span: TraceSpan | null) => void;
  className?: string;
}

const statusMeta: Record<SpanStatus, {tone: BadgeTone; label: string}> = {
  running: {tone: 'info', label: 'Running'},
  done: {tone: 'success', label: 'Done'},
  error: {tone: 'danger', label: 'Error'},
};

function fmt(ms: number): string {
  if (ms >= 1000) return `${(ms / 1000).toFixed(ms % 1000 === 0 ? 0 : 1)}s`;
  return `${Math.round(ms)}ms`;
}

const TICKS = [0, 0.25, 0.5, 0.75, 1];

/** Nested spans on a shared time axis — the trace view for an agent run.
 *  Running spans shimmer; click a row to inspect it in the detail panel. */
export function TraceWaterfall({spans, totalDuration, selectedId, onSelect, className}: TraceWaterfallProps) {
  const [internalSelected, setInternalSelected] = useState<string | null>(null);
  const selected = selectedId !== undefined ? selectedId : internalSelected;

  const total = useMemo(
    () => totalDuration ?? Math.max(1, ...spans.map((s) => s.start + s.duration)),
    [spans, totalDuration],
  );

  const selectedSpan = spans.find((s) => s.id === selected) ?? null;

  const pick = (span: TraceSpan) => {
    const next = selected === span.id ? null : span.id;
    setInternalSelected(next);
    onSelect?.(next ? span : null);
  };

  return (
    <div className={cn('overflow-hidden rounded-lg border border-border bg-surface', className)}>
      {/* Time axis */}
      <div className="relative h-6 border-b border-border-soft">
        {TICKS.map((t) => (
          <span
            key={t}
            className={cn(
              'absolute top-1/2 -translate-y-1/2 text-xs tabular-nums text-fg-subtle',
              t === 0 && 'left-0',
              t === 1 && 'right-0',
              t !== 0 && t !== 1 && '-translate-x-1/2',
            )}
            style={t !== 0 && t !== 1 ? {left: `${t * 100}%`} : undefined}>
            {fmt(total * t)}
          </span>
        ))}
      </div>

      {/* Span rows */}
      <div className="flex flex-col divide-y divide-border-soft/60">
        {spans.map((span) => {
          const status = span.status ?? 'done';
          const isSelected = selected === span.id;
          const left = (span.start / total) * 100;
          const width = Math.max((span.duration / total) * 100, 0.4);
          return (
            <button
              key={span.id}
              type="button"
              onClick={() => pick(span)}
              aria-pressed={isSelected}
              className={cn(
                'flex w-full items-center gap-3 px-3 py-1.5 text-left transition',
                'hover:bg-subtle focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-accent',
                isSelected && 'bg-accent-soft/40',
              )}>
              <span
                className="flex w-44 shrink-0 items-baseline gap-2 truncate text-xs"
                style={{paddingLeft: `${(span.depth ?? 0) * 14 + 4}px`}}>
                <span className="truncate text-fg">{span.label}</span>
                <span className="ml-auto shrink-0 tabular-nums text-fg-subtle">{fmt(span.duration)}</span>
              </span>
              <span className="relative h-5 min-w-0 flex-1">
                <span
                  className={cn(
                    'absolute top-1/2 h-3.5 -translate-y-1/2 rounded-full',
                    status === 'done' && 'bg-accent/70',
                    status === 'error' && 'bg-danger',
                    status === 'running' &&
                      'animate-shimmer bg-[length:200%_100%] bg-[linear-gradient(90deg,var(--dt-accent),var(--dt-accent-strong),var(--dt-accent))] motion-reduce:animate-none',
                    isSelected && 'ring-2 ring-accent ring-offset-1 ring-offset-surface',
                  )}
                  style={{left: `${left}%`, width: `${width}%`, minWidth: '4px'}}
                />
              </span>
            </button>
          );
        })}
        {spans.length === 0 && <div className="px-4 py-8 text-center text-sm text-fg-muted">No spans</div>}
      </div>

      {/* Detail panel */}
      {selectedSpan && (
        <div className="border-t border-border-soft bg-subtle/50 px-4 py-3">
          <div className="mb-2 flex flex-wrap items-center gap-2">
            <span className="text-sm font-medium text-fg">{selectedSpan.label}</span>
            <Badge tone={statusMeta[selectedSpan.status ?? 'done'].tone} size="sm">
              {statusMeta[selectedSpan.status ?? 'done'].label}
            </Badge>
            <span className="text-xs tabular-nums text-fg-subtle">
              start {fmt(selectedSpan.start)} · duration {fmt(selectedSpan.duration)}
            </span>
          </div>
          {selectedSpan.detail}
        </div>
      )}
    </div>
  );
}
