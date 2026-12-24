import {useState} from 'react';
import type {ReactNode} from 'react';
import {cn} from './cn';

export interface ChecklistItem {
  id: string;
  label: ReactNode;
  description?: ReactNode;
  done?: boolean;
  onClick?: () => void;
}

export interface OnboardingChecklistProps {
  title?: ReactNode;
  items: ChecklistItem[];
  /** Controlled done-state overrides per item id. */
  done?: string[];
  onToggle?: (id: string) => void;
  /** Fires when every item is done. */
  onComplete?: () => void;
  className?: string;
}

/** Getting-started checklist — progress ring header, checkable rows. */
export function OnboardingChecklist({title = 'Get started', items, done, onToggle, onComplete, className}: OnboardingChecklistProps) {
  const [internal, setInternal] = useState<string[]>(done ?? items.filter((i) => i.done).map((i) => i.id));
  const doneIds = done ?? internal;
  const total = items.length;
  const count = items.filter((i) => doneIds.includes(i.id)).length;
  const pct = total ? Math.round((count / total) * 100) : 0;

  const toggle = (id: string) => {
    const next = doneIds.includes(id) ? doneIds.filter((x) => x !== id) : [...doneIds, id];
    setInternal(next);
    onToggle?.(id);
    if (next.length === total) onComplete?.();
  };

  return (
    <div className={cn('flex w-full max-w-sm flex-col rounded-xl border border-border bg-surface', className)}>
      <div className="flex items-center gap-3 border-b border-border-soft p-4">
        <span
          role="img"
          aria-label={`${pct}% complete`}
          className="flex size-10 items-center justify-center rounded-full text-xs font-semibold text-accent-text"
          style={{
            background: `conic-gradient(var(--dt-accent) ${pct}%, var(--dt-muted) ${pct}%)`,
          }}>
          <span className="flex size-8 items-center justify-center rounded-full bg-surface">{pct}%</span>
        </span>
        <div className="flex flex-col">
          <span className="text-sm font-semibold text-fg">{title}</span>
          <span className="text-xs text-fg-muted">{count} of {total} complete</span>
        </div>
      </div>
      <ul className="flex list-none flex-col p-1.5">
        {items.map((item) => {
          const isDone = doneIds.includes(item.id);
          return (
            <li key={item.id}>
              <button
                type="button"
                aria-pressed={isDone}
                onClick={() => { toggle(item.id); item.onClick?.(); }}
                className="flex min-h-11 w-full cursor-pointer items-start gap-2.5 rounded-md px-2.5 py-2.5 text-left transition-colors hover:bg-subtle focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent">
                <span
                  aria-hidden="true"
                  className={cn(
                    'mt-0.5 flex size-4.5 shrink-0 items-center justify-center rounded-full border-2 transition-colors motion-reduce:transition-none',
                    isDone ? 'border-accent bg-accent text-accent-fg' : 'border-border',
                  )}
                  style={{width: 18, height: 18}}>
                  {isDone && (
                    <svg width="10" height="10" viewBox="0 0 10 10" fill="none"><path d="M1.5 5.5l2.5 2.5 4.5-5" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" /></svg>
                  )}
                </span>
                <span className="flex flex-col gap-0.5">
                  <span className={cn('text-sm', isDone ? 'text-fg-subtle line-through' : 'font-medium text-fg')}>
                    {item.label}
                  </span>
                  {item.description && <span className="text-xs text-fg-muted">{item.description}</span>}
                </span>
              </button>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
