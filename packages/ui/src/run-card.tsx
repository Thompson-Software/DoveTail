import {useState} from 'react';
import type {ReactNode} from 'react';
import {cn} from './cn';
import {Badge} from './badge';
import type {BadgeTone} from './badge';
import {Spinner} from './spinner';

export type RunStatus = 'queued' | 'running' | 'done' | 'error' | 'cancelled';

const statusMeta: Record<RunStatus, {tone: BadgeTone; label: string}> = {
  queued: {tone: 'neutral', label: 'Queued'},
  running: {tone: 'info', label: 'Running'},
  done: {tone: 'success', label: 'Done'},
  error: {tone: 'danger', label: 'Error'},
  cancelled: {tone: 'neutral', label: 'Cancelled'},
};

function StatusGlyph({status}: {status: RunStatus}) {
  const base = 'flex size-5 shrink-0 items-center justify-center';
  if (status === 'done') {
    return (
      <span className={cn(base, 'text-success-text')}>
        <svg aria-hidden="true" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="size-4">
          <path d="m3.5 8.5 3 3 6-7" />
        </svg>
      </span>
    );
  }
  if (status === 'error') {
    return (
      <span className={cn(base, 'text-danger-text')}>
        <svg aria-hidden="true" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" className="size-4">
          <path d="M4 4l8 8M12 4l-8 8" />
        </svg>
      </span>
    );
  }
  if (status === 'cancelled') {
    return (
      <span className={cn(base, 'text-fg-subtle')}>
        <svg aria-hidden="true" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" className="size-3.5">
          <path d="M4 8h8" />
        </svg>
      </span>
    );
  }
  if (status === 'running') {
    return (
      <span className={cn(base, 'text-info-text')}>
        <Spinner size="sm" label="Running" />
      </span>
    );
  }
  return (
    <span className={cn(base, 'text-fg-subtle')}>
      <svg aria-hidden="true" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" className="size-3.5">
        <circle cx="8" cy="8" r="5.5" />
      </svg>
    </span>
  );
}

export interface RunCardProps {
  /** Run title — task or prompt summary. */
  title: ReactNode;
  status?: RunStatus;
  /** Which agent or pipeline produced it. */
  agent?: ReactNode;
  /** Wall-clock duration, e.g. "1m 24s". */
  duration?: ReactNode;
  /** Total cost, e.g. "$0.12". */
  cost?: ReactNode;
  /** Number of tool calls / steps taken. */
  steps?: number;
  /** Expanded content — typically ToolCall rows. */
  children?: ReactNode;
  defaultOpen?: boolean;
  onToggle?: (open: boolean) => void;
  className?: string;
}

/** One agent run end to end — status, duration, cost, step count, expanding
 *  into its tool calls. */
export function RunCard({
  title,
  status = 'done',
  agent,
  duration,
  cost,
  steps,
  children,
  defaultOpen = false,
  onToggle,
  className,
}: RunCardProps) {
  const [open, setOpen] = useState(defaultOpen);
  const expandable = children != null;
  const meta = statusMeta[status];

  const toggle = () => {
    if (!expandable) return;
    const next = !open;
    setOpen(next);
    onToggle?.(next);
  };

  return (
    <div className={cn('overflow-hidden rounded-lg border border-border bg-surface', className)}>
      <button
        type="button"
        onClick={toggle}
        disabled={!expandable}
        aria-expanded={expandable ? open : undefined}
        className={cn(
          'flex w-full items-center gap-3 px-4 py-3 text-left transition',
          expandable ? 'cursor-pointer hover:bg-subtle focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-accent' : 'cursor-default',
        )}>
        <StatusGlyph status={status} />
        <span className="flex min-w-0 flex-1 flex-col">
          <span className="truncate text-sm font-medium text-fg">{title}</span>
          <span className="truncate text-xs text-fg-muted">
            {[agent, steps !== undefined && `${steps} steps`, duration, cost].filter(Boolean).join(' · ')}
          </span>
        </span>
        <span className="flex shrink-0 items-center gap-2">
          <Badge tone={meta.tone} size="sm">
            {meta.label}
          </Badge>
          {expandable && (
            <svg
              aria-hidden="true"
              viewBox="0 0 16 16"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              className={cn('size-4 text-fg-subtle transition-transform motion-reduce:transition-none', open && 'rotate-180')}>
              <path d="m4 6 4 4 4-4" />
            </svg>
          )}
        </span>
      </button>
      {open && expandable && <div className="flex flex-col gap-2 border-t border-border-soft bg-subtle/50 p-3">{children}</div>}
    </div>
  );
}
