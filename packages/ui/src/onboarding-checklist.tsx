import {useState} from 'react';
import type {ReactNode} from 'react';
import {cn} from './cn';
import {Button} from './button';

export interface ChecklistItem {
  id: string;
  label: ReactNode;
  /** Supporting copy, shown in the expanded row. */
  description?: ReactNode;
  /** Right-aligned hint — time estimate, dependency, etc. */
  meta?: ReactNode;
  /** Locked rows show a lock icon and don't respond. */
  locked?: boolean;
  /** Primary action rendered in the expanded row, e.g. "Connect bank". */
  actionLabel?: string;
  onAction?: (id: string) => void;
  /** Quiet action next to the primary one, e.g. "Skip for now". */
  skipLabel?: string;
  onSkip?: (id: string) => void;
  done?: boolean;
  onClick?: () => void;
}

export interface OnboardingChecklistProps {
  title?: ReactNode;
  items: ChecklistItem[];
  /** Appended to the header count line, e.g. "about 6 min left". */
  timeEstimate?: ReactNode;
  /** Controlled done-state overrides per item id. */
  done?: string[];
  onToggle?: (id: string) => void;
  /** Fires when every item is done. */
  onComplete?: () => void;
  /** When provided, renders a close button in the header. */
  onDismiss?: () => void;
  className?: string;
}

function CheckIcon() {
  return (
    <svg width="10" height="10" viewBox="0 0 10 10" fill="none" aria-hidden="true">
      <path d="M1.5 5.5l2.5 2.5 4.5-5" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function LockIcon() {
  return (
    <svg width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden="true">
      <rect x="2" y="5" width="8" height="6" rx="1.5" stroke="currentColor" strokeWidth="1.5" />
      <path d="M4 5V3.5a2 2 0 014 0V5" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  );
}

function HalfCircleIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
      <circle cx="9" cy="9" r="7.25" stroke="currentColor" strokeWidth="1.5" />
      <path d="M9 1.75a7.25 7.25 0 010 14.5V1.75z" fill="currentColor" />
    </svg>
  );
}

/** Getting-started checklist — segmented progress, expanding rows, per-state icons. */
export function OnboardingChecklist({
  title = 'Get started',
  items,
  timeEstimate,
  done,
  onToggle,
  onComplete,
  onDismiss,
  className,
}: OnboardingChecklistProps) {
  const [internal, setInternal] = useState<string[]>(done ?? items.filter((i) => i.done).map((i) => i.id));
  const doneIds = done ?? internal;
  const total = items.length;
  const count = items.filter((i) => doneIds.includes(i.id)).length;
  const firstOpen = items.find((i) => !doneIds.includes(i.id) && !i.locked);
  const [expandedId, setExpandedId] = useState<string | null>(firstOpen?.id ?? null);

  const toggle = (id: string) => {
    const next = doneIds.includes(id) ? doneIds.filter((x) => x !== id) : [...doneIds, id];
    setInternal(next);
    onToggle?.(id);
    if (next.length === total) onComplete?.();
  };

  return (
    <div className={cn('flex w-full max-w-sm flex-col rounded-xl border border-border bg-surface', className)}>
      <div className="flex items-start justify-between gap-3 p-5 pb-4">
        <div className="flex flex-col gap-0.5">
          <span className="text-md font-semibold text-fg">{title}</span>
          <span className="text-sm text-fg-muted">
            {count} of {total} done{timeEstimate ? <> · {timeEstimate}</> : null}
          </span>
        </div>
        {onDismiss && (
          <button
            type="button"
            aria-label="Dismiss"
            onClick={onDismiss}
            className="flex size-8 shrink-0 cursor-pointer items-center justify-center rounded-md text-fg-subtle transition-colors hover:bg-subtle hover:text-fg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent">
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
              <path d="M1 1l12 12M13 1L1 13" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            </svg>
          </button>
        )}
      </div>
      <div aria-hidden="true" className="flex gap-1.5 px-5 pb-4">
        {items.map((item) => (
          <span
            key={item.id}
            className={cn(
              'h-1.5 flex-1 rounded-full transition-colors motion-reduce:transition-none',
              doneIds.includes(item.id) ? 'bg-accent' : 'bg-muted',
            )}
          />
        ))}
      </div>
      <ul className="flex list-none flex-col p-0 pb-3">
        {items.map((item) => {
          const isDone = doneIds.includes(item.id);
          const isCurrent = !isDone && !item.locked && item.id === firstOpen?.id;
          const expanded = expandedId === item.id && !isDone;
          const expandable = !item.locked && (item.description || item.actionLabel);
          return (
            <li key={item.id} className="list-none px-3">
              <div
                className={cn(
                  'flex flex-col rounded-lg transition-colors motion-reduce:transition-none',
                  expanded && 'bg-subtle',
                )}>
                <div className="flex items-center gap-3 px-2 py-2.5">
                  {item.locked ? (
                    <span aria-hidden="true" className="flex size-4.5 shrink-0 items-center justify-center text-fg-subtle" style={{width: 18, height: 18}}>
                      <LockIcon />
                    </span>
                  ) : (
                    <button
                      type="button"
                      role="checkbox"
                      aria-checked={isDone}
                      aria-label={`${isDone ? 'Mark not done' : 'Mark done'}: ${typeof item.label === 'string' ? item.label : item.id}`}
                      onClick={() => { toggle(item.id); item.onClick?.(); }}
                      className={cn(
                        'flex size-6 shrink-0 cursor-pointer items-center justify-center rounded-full transition-colors motion-reduce:transition-none',
                        'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-surface',
                      )}>
                      <span
                        aria-hidden="true"
                        className={cn(
                          'flex shrink-0 items-center justify-center rounded-full transition-colors motion-reduce:transition-none',
                          isDone ? 'bg-success text-inverse-fg' : isCurrent ? 'text-fg' : 'border-2 border-track text-transparent group-hover:border-fg-subtle hover:border-fg-subtle',
                        )}
                        style={{width: 18, height: 18}}>
                        {isDone ? <CheckIcon /> : isCurrent ? <HalfCircleIcon /> : null}
                      </span>
                    </button>
                  )}
                  <button
                    type="button"
                    disabled={item.locked || undefined}
                    aria-expanded={expandable ? expanded : undefined}
                    aria-disabled={item.locked || undefined}
                    onClick={() => {
                      if (item.locked) return;
                      if (expandable) setExpandedId(expanded ? null : item.id);
                      else { toggle(item.id); item.onClick?.(); }
                    }}
                    className={cn(
                      'flex min-w-0 flex-1 cursor-pointer items-baseline justify-between gap-3 rounded-md py-1 text-left',
                      'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent',
                      item.locked && 'cursor-not-allowed',
                    )}>
                    <span
                      className={cn(
                        'truncate text-sm',
                        isDone ? 'font-normal text-fg' : isCurrent ? 'font-semibold text-fg' : item.locked ? 'text-fg-subtle' : 'font-normal text-fg',
                      )}>
                      {item.label}
                    </span>
                    {item.meta && <span className="shrink-0 text-xs text-fg-subtle">{item.meta}</span>}
                  </button>
                  {expandable && !item.locked && (
                    <svg
                      width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden="true"
                      className={cn('shrink-0 text-fg-subtle transition-transform motion-reduce:transition-none', expanded && 'rotate-90')}>
                      <path d="M4 2l4 4-4 4" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  )}
                </div>
                {expanded && (
                  <div className="flex flex-col gap-3 px-2 pb-3 pl-11">
                    {item.description && <p className="text-sm text-fg-muted">{item.description}</p>}
                    {(item.actionLabel || item.skipLabel) && (
                      <div className="flex items-center gap-3">
                        {item.actionLabel && (
                          <Button
                            size="sm"
                            onClick={() => { item.onAction?.(item.id); toggle(item.id); }}>
                            {item.actionLabel}
                          </Button>
                        )}
                        {item.skipLabel && (
                          <Button size="sm" variant="ghost" onClick={() => item.onSkip?.(item.id)}>
                            {item.skipLabel}
                          </Button>
                        )}
                      </div>
                    )}
                  </div>
                )}
              </div>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
