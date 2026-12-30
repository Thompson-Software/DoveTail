import {useEffect, useMemo, useRef, useState} from 'react';
import type {ReactNode} from 'react';
import {cn} from './cn';
import {inputBase, inputFocus, inputSizes} from './input-styles';

export interface ComboboxOption {
  value: string;
  label: ReactNode;
  /** Plain-text form of the label — the input element cannot render JSX, so
   *  this is what shows in the field when the option is selected, and what
   *  filtering matches first. Required whenever label is not a string. */
  text?: string;
  keywords?: string;
  icon?: ReactNode;
  disabled?: boolean;
}

export interface ComboboxProps {
  options: ComboboxOption[];
  value?: string;
  defaultValue?: string;
  onChange?: (value: string) => void;
  placeholder?: string;
  /** Shown when nothing matches the query. */
  emptyMessage?: ReactNode;
  disabled?: boolean;
  'aria-label'?: string;
  className?: string;
}

/** Searchable select — type to filter, arrows + Enter to pick, Escape closes. */
export function Combobox({
  options,
  value,
  defaultValue,
  onChange,
  placeholder = 'Search…',
  emptyMessage = 'No matches.',
  disabled,
  'aria-label': ariaLabel,
  className,
}: ComboboxProps) {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [internal, setInternal] = useState(defaultValue ?? '');
  const [active, setActive] = useState(0);
  const rootRef = useRef<HTMLDivElement>(null);
  const current = value ?? internal;

  const optionText = (o: ComboboxOption) => o.text ?? (typeof o.label === 'string' ? o.label : '');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return options;
    return options.filter((o) => {
      return optionText(o).toLowerCase().includes(q) || o.keywords?.toLowerCase().includes(q);
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [options, query]);

  const selectedOption = options.find((o) => o.value === current);

  useEffect(() => {
    if (!open) return;
    const onDoc = (e: MouseEvent) => {
      if (!rootRef.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener('mousedown', onDoc);
    return () => document.removeEventListener('mousedown', onDoc);
  }, [open]);

  const select = (opt: ComboboxOption) => {
    if (opt.disabled) return;
    setInternal(opt.value);
    onChange?.(opt.value);
    setQuery('');
    setOpen(false);
  };

  return (
    <div ref={rootRef} className={cn('relative inline-block w-full max-w-xs', className)}>
      <input
        type="text"
        role="combobox"
        aria-expanded={open}
        aria-label={ariaLabel ?? placeholder}
        disabled={disabled}
        placeholder={selectedOption ? undefined : placeholder}
        value={open ? query : (selectedOption ? optionText(selectedOption) : '')}
        onFocus={() => setOpen(true)}
        onChange={(e) => { setQuery(e.target.value); setOpen(true); setActive(0); }}
        onKeyDown={(e) => {
          if (e.key === 'ArrowDown') { setActive((a) => Math.min(a + 1, filtered.length - 1)); e.preventDefault(); }
          if (e.key === 'ArrowUp') { setActive((a) => Math.max(a - 1, 0)); e.preventDefault(); }
          if (e.key === 'Enter' && filtered[active]) { select(filtered[active]); e.preventDefault(); }
          if (e.key === 'Escape') { setOpen(false); setQuery(''); }
        }}
        className={cn(
          inputBase,
          inputFocus,
          'w-full',
          inputSizes.md,
        )}
      />
      {open && (
        <div
          role="listbox"
          className="absolute left-0 top-full z-dropdown mt-1.5 max-h-64 w-full overflow-y-auto rounded-lg border border-border bg-surface p-1 shadow-overlay">
          {filtered.length === 0 && (
            <div className="px-3 py-4 text-center text-sm text-fg-muted">{emptyMessage}</div>
          )}
          {filtered.map((opt, i) => (
            <button
              key={opt.value}
              type="button"
              role="option"
              aria-selected={opt.value === current}
              disabled={opt.disabled}
              onMouseEnter={() => setActive(i)}
              onClick={() => select(opt)}
              className={cn(
                'flex min-h-9 w-full cursor-pointer items-center gap-2 rounded-md px-2.5 py-1.5 text-left text-sm transition-colors motion-reduce:transition-none',
                'disabled:cursor-not-allowed disabled:opacity-50',
                i === active ? 'bg-subtle text-fg' : 'text-fg-muted',
              )}>
              {opt.icon && <span aria-hidden="true" className="shrink-0 text-fg-subtle">{opt.icon}</span>}
              <span className="flex-1 truncate">{opt.label}</span>
              {opt.value === current && (
                <svg width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden="true" className="shrink-0 text-accent-text">
                  <path d="M2 6.5l2.5 2.5L10 3.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              )}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
