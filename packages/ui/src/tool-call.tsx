import {useState} from 'react';
import type {ReactNode} from 'react';
import {cn} from './cn';
import {Badge} from './badge';
import type {BadgeTone} from './badge';
import {Spinner} from './spinner';

export type ToolCallStatus = 'queued' | 'running' | 'done' | 'error';

const statusMeta: Record<ToolCallStatus, {tone: BadgeTone; label: string}> = {
  queued: {tone: 'neutral', label: 'Queued'},
  running: {tone: 'info', label: 'Running'},
  done: {tone: 'success', label: 'Done'},
  error: {tone: 'danger', label: 'Error'},
};

export interface ToolCallProps {
  /** Tool name, e.g. "search_docs". */
  name: ReactNode;
  /** Tool glyph — consumer-supplied icon. */
  icon?: ReactNode;
  /** One-line summary of the call's input. */
  summary?: ReactNode;
  status?: ToolCallStatus;
  /** Elapsed time, e.g. "1.2s". */
  duration?: ReactNode;
  /** Input payload revealed when expanded. Strings render in a mono block. */
  input?: ReactNode;
  /** Output payload revealed when expanded. */
  output?: ReactNode;
  defaultOpen?: boolean;
  onToggle?: (open: boolean) => void;
  className?: string;
}

function Payload({label, children}: {label: string; children: ReactNode}) {
  return (
    <div className="flex flex-col gap-1.5">
      <span className="text-xs font-medium uppercase tracking-wide text-fg-subtle">{label}</span>
      {typeof children === 'string' ? (
        <pre className="overflow-x-auto rounded-md bg-subtle px-3 py-2 font-mono text-xs leading-relaxed text-fg-muted">
          {children}
        </pre>
      ) : (
        children
      )}
    </div>
  );
}

/** One tool invocation inside an agent run — name, summary, live status,
 *  expandable input/output payloads. */
export function ToolCall({
  name,
  icon,
  summary,
  status = 'done',
  duration,
  input,
  output,
  defaultOpen = false,
  onToggle,
  className,
}: ToolCallProps) {
  const [open, setOpen] = useState(defaultOpen);
  const expandable = input != null || output != null;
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
          'flex w-full items-center gap-3 px-3 py-2.5 text-left transition',
          expandable ? 'cursor-pointer hover:bg-subtle focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-accent' : 'cursor-default',
        )}>
        {icon && <span className="flex size-6 shrink-0 items-center justify-center text-fg-muted">{icon}</span>}
        <span className="flex min-w-0 flex-1 items-baseline gap-2">
          <span className="shrink-0 font-mono text-sm font-medium text-fg">{name}</span>
          {summary && <span className="truncate text-sm text-fg-muted">{summary}</span>}
        </span>
        <span className="flex shrink-0 items-center gap-2">
          {status === 'running' && <Spinner size="sm" label="Running" />}
          <Badge tone={meta.tone} size="sm">
            {meta.label}
          </Badge>
          {duration && <span className="text-xs tabular-nums text-fg-subtle">{duration}</span>}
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
      {open && expandable && (
        <div className="flex flex-col gap-3 border-t border-border-soft px-3 py-3">
          {input != null && <Payload label="Input">{input}</Payload>}
          {output != null && <Payload label="Output">{output}</Payload>}
        </div>
      )}
    </div>
  );
}
