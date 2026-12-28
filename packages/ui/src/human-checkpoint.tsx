import {useState} from 'react';
import type {ReactNode} from 'react';
import {cn} from './cn';
import {Badge} from './badge';
import {Button} from './button';

export interface CheckpointOption {
  value: string;
  label: ReactNode;
  description?: ReactNode;
}

export interface HumanCheckpointProps {
  /** Heading — defaults to a paused-run framing. */
  title?: ReactNode;
  /** What happened so far — progress summary. */
  summary?: ReactNode;
  /** The one decision needed. */
  question?: ReactNode;
  /** Choice input — rendered as selectable cards. */
  options?: CheckpointOption[];
  resumeLabel?: ReactNode;
  /** Disables the resume action and spins it. */
  pending?: boolean;
  onSelect?: (value: string) => void;
  /** Receives the selected option value, if any. */
  onResume?: (value: string | undefined) => void;
  className?: string;
}

function PauseIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 16 16" fill="currentColor" className="size-3.5">
      <rect x="4" y="3" width="2.5" height="10" rx="1" />
      <rect x="9.5" y="3" width="2.5" height="10" rx="1" />
    </svg>
  );
}

/** Paused-run card — what happened so far, the one decision needed, a choice
 *  input, and resume. Blocks the run until a person answers. */
export function HumanCheckpoint({
  title = 'Paused — needs you',
  summary,
  question,
  options,
  resumeLabel = 'Resume run',
  pending = false,
  onSelect,
  onResume,
  className,
}: HumanCheckpointProps) {
  const [selected, setSelected] = useState<string | undefined>(undefined);
  const needsChoice = options != null && options.length > 0;

  const pick = (value: string) => {
    setSelected(value);
    onSelect?.(value);
  };

  return (
    <div className={cn('overflow-hidden rounded-lg border border-warning/40 bg-surface', className)}>
      <div className="flex items-center gap-2 border-b border-border-soft bg-warning-soft/50 px-4 py-2.5">
        <span className="flex size-6 items-center justify-center rounded-md bg-warning-soft text-warning-text">
          <PauseIcon />
        </span>
        <span className="text-sm font-medium text-fg">{title}</span>
        <Badge tone="warning" size="sm" className="ml-auto">
          Checkpoint
        </Badge>
      </div>
      <div className="flex flex-col gap-3 px-4 py-3.5">
        {summary && <p className="text-sm text-fg-muted">{summary}</p>}
        {question && <p className="text-sm font-medium text-fg">{question}</p>}
        {needsChoice && (
          <div role="radiogroup" aria-label={typeof question === 'string' ? question : 'Choose an option'} className="grid gap-2 sm:grid-cols-2">
            {options.map((option) => {
              const active = selected === option.value;
              return (
                <button
                  key={option.value}
                  type="button"
                  role="radio"
                  aria-checked={active}
                  disabled={pending}
                  onClick={() => pick(option.value)}
                  className={cn(
                    'flex flex-col gap-0.5 rounded-md border px-3 py-2.5 text-left transition',
                    'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent',
                    active ? 'border-accent bg-accent-soft/60' : 'border-border hover:border-border-strong hover:bg-subtle',
                    pending && 'cursor-not-allowed opacity-60',
                  )}>
                  <span className="flex items-center gap-2 text-sm font-medium text-fg">
                    <span
                      aria-hidden="true"
                      className={cn(
                        'flex size-3.5 shrink-0 items-center justify-center rounded-full border',
                        active ? 'border-accent' : 'border-border-strong',
                      )}>
                      {active && <span className="size-1.5 rounded-full bg-accent" />}
                    </span>
                    {option.label}
                  </span>
                  {option.description && <span className="pl-5.5 text-xs text-fg-muted">{option.description}</span>}
                </button>
              );
            })}
          </div>
        )}
        <div className="flex justify-end">
          <Button
            type="button"
            onClick={() => onResume?.(selected)}
            loading={pending}
            disabled={pending || (needsChoice && selected === undefined)}>
            {resumeLabel}
          </Button>
        </div>
      </div>
    </div>
  );
}
