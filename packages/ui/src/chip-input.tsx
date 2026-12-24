import {useState} from 'react';
import type {KeyboardEvent} from 'react';
import {cn} from './cn';

export interface ChipInputProps {
  value?: string[];
  defaultValue?: string[];
  onChange?: (chips: string[]) => void;
  placeholder?: string;
  /** Keys that commit a chip. */
  separators?: string[];
  /** Validate before adding — return false to reject. */
  validate?: (chip: string) => boolean;
  disabled?: boolean;
  'aria-label'?: string;
  className?: string;
}

/** Token input — type + Enter/comma adds a chip, Backspace removes the last,
 *  × on a chip removes it. For tags, emails, invitees. */
export function ChipInput({
  value,
  defaultValue = [],
  onChange,
  placeholder = 'Add…',
  separators = ['Enter', ','],
  validate,
  disabled,
  'aria-label': ariaLabel,
  className,
}: ChipInputProps) {
  const [internal, setInternal] = useState<string[]>(defaultValue);
  const [draft, setDraft] = useState('');
  const chips = value ?? internal;

  const setChips = (next: string[]) => {
    setInternal(next);
    onChange?.(next);
  };

  const commit = () => {
    const chip = draft.trim().replace(/,$/, '');
    if (!chip) return;
    if (validate && !validate(chip)) return;
    if (!chips.includes(chip)) setChips([...chips, chip]);
    setDraft('');
  };

  const onKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (separators.includes(e.key)) {
      e.preventDefault();
      commit();
    } else if (e.key === 'Backspace' && !draft && chips.length) {
      setChips(chips.slice(0, -1));
    }
  };

  return (
    <div
      className={cn(
        'flex min-h-10 w-full max-w-md cursor-text flex-wrap items-center gap-1.5 rounded-md border border-border bg-surface px-2.5 py-1.5',
        'focus-within:ring-2 focus-within:ring-accent transition-shadow',
        disabled && 'cursor-not-allowed opacity-60',
        className,
      )}
      onClick={(e) => (e.currentTarget.querySelector('input') as HTMLInputElement)?.focus()}>
      {chips.map((chip) => (
        <span
          key={chip}
          className="inline-flex items-center gap-1 rounded-md bg-subtle py-0.5 pl-2 pr-1 text-sm text-fg">
          {chip}
          <button
            type="button"
            aria-label={`Remove ${chip}`}
            disabled={disabled}
            onClick={() => setChips(chips.filter((c) => c !== chip))}
            className="flex min-h-6 min-w-6 cursor-pointer items-center justify-center rounded-sm text-fg-subtle transition-colors hover:text-fg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent">
            <svg width="10" height="10" viewBox="0 0 10 10" fill="none" aria-hidden="true">
              <path d="M1 1l8 8M9 1L1 9" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
            </svg>
          </button>
        </span>
      ))}
      <input
        type="text"
        aria-label={ariaLabel ?? placeholder}
        disabled={disabled}
        value={draft}
        onChange={(e) => setDraft(e.target.value)}
        onKeyDown={onKeyDown}
        onBlur={commit}
        placeholder={chips.length ? undefined : placeholder}
        className="min-w-16 flex-1 bg-transparent text-md text-fg outline-none placeholder:text-fg-subtle disabled:cursor-not-allowed"
      />
    </div>
  );
}
