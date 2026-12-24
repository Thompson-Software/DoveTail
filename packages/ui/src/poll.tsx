import {useState} from 'react';
import {cn} from './cn';

export interface PollOption {
  id: string;
  label: string;
  votes: number;
}

export interface PollProps {
  question?: string;
  options: PollOption[];
  /** Pre-selected option id — results show immediately. */
  value?: string;
  onVote?: (id: string) => void;
  /** Ends voting — shows results only. */
  closed?: boolean;
  className?: string;
}

/** Simple poll — vote once, then results animate in as bars. */
export function Poll({question, options, value, onVote, closed = false, className}: PollProps) {
  const [internal, setInternal] = useState<string | undefined>(value);
  const voted = closed || internal != null;
  const total = options.reduce((sum, o) => sum + o.votes, 0) + (voted && !closed ? 1 : 0);

  return (
    <fieldset className={cn('flex flex-col gap-2.5 rounded-lg border border-border bg-surface p-4', className)}>
      {question && <legend className="px-1 text-md font-semibold text-fg">{question}</legend>}
      {options.map((opt) => {
        const mine = internal === opt.id;
        const votes = opt.votes + (mine ? 1 : 0);
        const pct = total > 0 ? Math.round((votes / total) * 100) : 0;
        if (!voted) {
          return (
            <button
              key={opt.id}
              type="button"
              onClick={() => { setInternal(opt.id); onVote?.(opt.id); }}
              className="min-h-10 cursor-pointer rounded-md border border-border px-3 py-2 text-left text-sm font-medium text-fg transition-colors hover:bg-subtle focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent">
              {opt.label}
            </button>
          );
        }
        return (
          <div key={opt.id} className="relative overflow-hidden rounded-md border border-border px-3 py-2">
            <div
              aria-hidden="true"
              className={cn('absolute inset-y-0 left-0 transition-[width] duration-500 motion-reduce:transition-none', mine ? 'bg-accent-soft' : 'bg-subtle')}
              style={{width: `${pct}%`}}
            />
            <div className="relative flex items-center justify-between text-sm">
              <span className={cn('font-medium', mine ? 'text-accent-text' : 'text-fg')}>
                {opt.label}
                {mine && <span className="sr-only">(your vote)</span>}
              </span>
              <span className="tabular-nums text-fg-muted">{pct}%</span>
            </div>
          </div>
        );
      })}
      {voted && <div className="text-xs text-fg-subtle">{total} vote{total === 1 ? '' : 's'}</div>}
    </fieldset>
  );
}
