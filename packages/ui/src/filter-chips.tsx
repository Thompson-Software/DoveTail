import {useState} from 'react';
import type {ReactNode} from 'react';
import {cn} from './cn';

export interface FilterChip {
  id: string;
  label: ReactNode;
  icon?: ReactNode;
  /** Shows a count badge. */
  count?: number;
  disabled?: boolean;
}

export interface FilterChipsProps {
  chips: FilterChip[];
  /** Active chip ids. */
  value?: string[];
  defaultValue?: string[];
  onChange?: (ids: string[]) => void;
  /** single = radio behavior. */
  selection?: 'single' | 'multiple';
  'aria-label'?: string;
  className?: string;
}

/** Horizontal filter toggles — for list/table filtering. */
export function FilterChips({
  chips,
  value,
  defaultValue = [],
  onChange,
  selection = 'multiple',
  'aria-label': ariaLabel = 'Filters',
  className,
}: FilterChipsProps) {
  const [internal, setInternal] = useState<string[]>(defaultValue);
  const current = value ?? internal;

  const toggle = (id: string) => {
    let next: string[];
    if (selection === 'single') {
      next = current.includes(id) ? [] : [id];
    } else {
      next = current.includes(id) ? current.filter((x) => x !== id) : [...current, id];
    }
    setInternal(next);
    onChange?.(next);
  };

  return (
    <div role="group" aria-label={ariaLabel} className={cn('flex flex-wrap items-center gap-1.5', className)}>
      {chips.map((chip) => {
        const active = current.includes(chip.id);
        return (
          <button
            key={chip.id}
            type="button"
            aria-pressed={active}
            disabled={chip.disabled}
            onClick={() => toggle(chip.id)}
            className={cn(
              'inline-flex min-h-8 cursor-pointer items-center gap-1.5 rounded-full border px-3 text-sm font-medium transition-colors motion-reduce:transition-none',
              'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent',
              'disabled:cursor-not-allowed disabled:opacity-50',
              active
                ? 'border-accent bg-accent-soft text-accent-text'
                : 'border-border bg-surface text-fg-muted hover:bg-subtle hover:text-fg',
            )}>
            {chip.icon}
            {chip.label}
            {chip.count != null && (
              <span className={cn('text-xs tabular-nums', active ? 'text-accent-text' : 'text-fg-subtle')}>
                {chip.count}
              </span>
            )}
          </button>
        );
      })}
    </div>
  );
}
