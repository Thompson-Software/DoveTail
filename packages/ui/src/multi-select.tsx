import {useEffect, useMemo, useRef, useState} from 'react';
import type {KeyboardEvent, ReactNode} from 'react';
import {cn} from './cn';

export interface MultiSelectOption {
  value: string;
  label: ReactNode;
  keywords?: string;
  icon?: ReactNode;
  disabled?: boolean;
}

export interface MultiSelectProps {
  options: MultiSelectOption[];
  value?: string[];
  defaultValue?: string[];
  onChange?: (values: string[]) => void;
  placeholder?: string;
  emptyMessage?: ReactNode;
  /** Chips shown in the trigger before collapsing to "+N more" — default 3. */
  maxChips?: number;
  /** Chip content — defaults to the option label. */
  renderChip?: (option: MultiSelectOption) => ReactNode;
  disabled?: boolean;
  'aria-label'?: string;
  className?: string;
}

/** Combobox with a chip summary — click rows to toggle, type to filter,
 *  Backspace in the empty query removes the last chip. */
export function MultiSelect({
  options,
  value,
  defaultValue = [],
  onChange,
  placeholder = 'Select…',
  emptyMessage = 'No matches.',
  maxChips = 3,
  renderChip,
  disabled,
  'aria-label': ariaLabel = 'Select',
  className,
}: MultiSelectProps) {
  const [internal, setInternal] = useState<string[]>(defaultValue);
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [active, setActive] = useState(0);
  const rootRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const current = value ?? internal;

  const commit = (next: string[]) => {
    setInternal(next);
    onChange?.(next);
  };

  const toggle = (v: string) => {
    commit(current.includes(v) ? current.filter((x) => x !== v) : [...current, v]);
  };

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return options;
    return options.filter((o) => {
      const label = typeof o.label === 'string' ? o.label : '';
      return label.toLowerCase().includes(q) || o.keywords?.toLowerCase().includes(q);
    });
  }, [options, query]);

  useEffect(() => {
    if (!open) return;
    const onDoc = (e: MouseEvent) => {
      if (!rootRef.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener('mousedown', onDoc);
    return () => document.removeEventListener('mousedown', onDoc);
  }, [open]);

  useEffect(() => {
    if (open) inputRef.current?.focus();
  }, [open]);

  const selectedOptions = current
    .map((v) => options.find((o) => o.value === v))
    .filter((o): o is MultiSelectOption => o != null);
  const hiddenCount = Math.max(0, selectedOptions.length - maxChips);

  const onKeyDown = (e: KeyboardEvent) => {
    if (e.key === 'Escape') setOpen(false);
    if (!open && (e.key === 'Enter' || e.key === 'ArrowDown')) {
      setOpen(true);
      return;
    }
    if (!open) return;
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setActive((a) => Math.min(filtered.length - 1, a + 1));
    }
    if (e.key === 'ArrowUp') {
      e.preventDefault();
      setActive((a) => Math.max(0, a - 1));
    }
    if (e.key === 'Enter') {
      e.preventDefault();
      const opt = filtered[active];
      if (opt && !opt.disabled) toggle(opt.value);
    }
    if (e.key === 'Backspace' && query === '' && current.length > 0) {
      commit(current.slice(0, -1));
    }
  };

  return (
    <div ref={rootRef} className={cn('relative', className)} onKeyDown={onKeyDown}>
      <div
        role="combobox"
        tabIndex={disabled ? -1 : 0}
        aria-expanded={open}
        aria-label={ariaLabel}
        aria-disabled={disabled || undefined}
        onClick={() => !disabled && setOpen(!open)}
        onKeyDown={(e) => {
          if ((e.key === 'Enter' || e.key === ' ') && e.target === e.currentTarget) {
            e.preventDefault();
            if (!disabled) setOpen(!open);
          }
        }}
        className={cn(
          'flex min-h-10 w-full cursor-pointer flex-wrap items-center gap-1.5 rounded-md border border-border bg-surface px-2.5 py-1.5 text-left transition-colors',
          'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent',
          disabled && 'cursor-not-allowed opacity-60',
        )}>
        {selectedOptions.length === 0 && <span className="px-1 text-md text-fg-subtle">{placeholder}</span>}
        {selectedOptions.slice(0, maxChips).map((opt) => (
          <span key={opt.value} className="inline-flex items-center gap-1 rounded-md bg-subtle px-1.5 py-0.5 text-xs text-fg">
            {renderChip ? renderChip(opt) : opt.label}
            <button
              type="button"
              aria-label={`Remove ${typeof opt.label === 'string' ? opt.label : 'chip'}`}
              className="cursor-pointer rounded-sm p-1.5 text-fg-subtle transition-colors hover:bg-muted hover:text-fg focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-accent"
              onClick={(e) => {
                e.stopPropagation();
                commit(current.filter((v) => v !== opt.value));
              }}>
              <svg width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden="true">
                <path d="M1 1l10 10M11 1L1 11" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
              </svg>
            </button>
          </span>
        ))}
        {hiddenCount > 0 && <span className="px-1 text-xs text-fg-muted">+{hiddenCount} more</span>}
        <svg aria-hidden="true" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className={cn('ml-auto size-4 shrink-0 text-fg-subtle transition-transform motion-reduce:transition-none', open && 'rotate-180')}>
          <path d="m4 6 4 4 4-4" />
        </svg>
      </div>
      {open && (
        <div className="absolute z-dropdown mt-1.5 w-full overflow-hidden rounded-lg border border-border bg-surface shadow-overlay">
          <div className="border-b border-border-soft px-2 py-1.5">
            <input
              ref={inputRef}
              value={query}
              onChange={(e) => {
                setQuery(e.target.value);
                setActive(0);
              }}
              placeholder="Filter…"
              aria-label="Filter options"
              className="w-full bg-transparent px-1.5 py-1 text-md text-fg placeholder:text-fg-subtle focus:outline-none"
            />
          </div>
          <ul role="listbox" aria-multiselectable="true" className="max-h-56 overflow-y-auto py-1">
            {filtered.length === 0 && <li className="px-3 py-2 text-sm text-fg-muted">{emptyMessage}</li>}
            {filtered.map((opt, i) => {
              const selected = current.includes(opt.value);
              return (
                <li
                  key={opt.value}
                  role="option"
                  aria-selected={selected}
                  aria-disabled={opt.disabled || undefined}
                  className={cn(
                    'flex cursor-pointer items-center gap-2.5 px-3 py-2 text-sm transition-colors',
                    i === active && 'bg-subtle',
                    opt.disabled ? 'cursor-not-allowed opacity-50' : 'text-fg',
                  )}
                  onMouseEnter={() => setActive(i)}
                  onClick={() => !opt.disabled && toggle(opt.value)}>
                  <span
                    aria-hidden="true"
                    className={cn(
                      'flex size-4 shrink-0 items-center justify-center rounded border transition-colors',
                      selected ? 'border-accent-strong bg-accent-strong text-accent-strong-fg' : 'border-border',
                    )}>
                    {selected && (
                      <svg width="10" height="10" viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="m2.5 6.5 2.5 2.5 4.5-5" />
                      </svg>
                    )}
                  </span>
                  {opt.icon && <span className="flex shrink-0 items-center text-fg-muted">{opt.icon}</span>}
                  <span className="min-w-0 flex-1 truncate">{opt.label}</span>
                </li>
              );
            })}
          </ul>
        </div>
      )}
    </div>
  );
}
