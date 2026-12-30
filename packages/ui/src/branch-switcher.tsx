import {cn} from './cn';

export interface BranchSwitcherProps {
  /** 1-based position of the visible variant. */
  index: number;
  /** Total variants of the message. */
  count: number;
  /** Move to a variant — receives the new 1-based index. */
  onChange?: (index: number) => void;
  className?: string;
}

/** Prev/next chevrons with an n/m counter — moves across regenerated
 *  variants of one message. */
export function BranchSwitcher({index, count, onChange, className}: BranchSwitcherProps) {
  if (count < 2) return null;
  const clamped = Math.min(Math.max(index, 1), count);

  const btn = cn(
    'flex min-h-6 min-w-6 cursor-pointer items-center justify-center rounded-sm text-fg-subtle',
    'transition hover:bg-subtle hover:text-fg active:bg-muted motion-reduce:transition-none',
    'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent',
    'disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:bg-transparent disabled:hover:text-fg-subtle',
  );

  return (
    <div role="group" aria-label={`Response variant ${clamped} of ${count}`} className={cn('inline-flex items-center gap-0.5', className)}>
      <button
        type="button"
        aria-label="Previous variant"
        disabled={clamped <= 1}
        onClick={() => onChange?.(clamped - 1)}
        className={btn}>
        <svg width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden="true">
          <path d="M7.5 2.5L4 6l3.5 3.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </button>
      <span className="min-w-8 text-center text-xs tabular-nums text-fg-subtle">
        {clamped}/{count}
      </span>
      <button
        type="button"
        aria-label="Next variant"
        disabled={clamped >= count}
        onClick={() => onChange?.(clamped + 1)}
        className={btn}>
        <svg width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden="true">
          <path d="M4.5 2.5L8 6l-3.5 3.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </button>
    </div>
  );
}
