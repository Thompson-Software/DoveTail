import {cn} from './cn';

export interface SuggestionChipsProps {
  /** Follow-up prompts to offer. */
  suggestions: string[];
  /** Chip picked — wire it to fill or send the composer. */
  onSelect?: (suggestion: string) => void;
  disabled?: boolean;
  className?: string;
}

/** Row of follow-up prompt chips — the "you might ask next" affordance
 *  under a response or beside an empty composer. */
export function SuggestionChips({suggestions, onSelect, disabled = false, className}: SuggestionChipsProps) {
  if (!suggestions.length) return null;
  return (
    <div role="group" aria-label="Suggested prompts" className={cn('flex flex-wrap gap-2', className)}>
      {suggestions.map((s) => (
        <button
          key={s}
          type="button"
          disabled={disabled}
          onClick={() => onSelect?.(s)}
          className={cn(
            'cursor-pointer rounded-full border border-border bg-surface px-3 py-1.5 text-sm text-fg-muted',
            'transition hover:bg-subtle hover:text-fg active:bg-muted motion-reduce:transition-none',
            'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent',
            'disabled:cursor-not-allowed disabled:opacity-60',
          )}>
          {s}
        </button>
      ))}
    </div>
  );
}
