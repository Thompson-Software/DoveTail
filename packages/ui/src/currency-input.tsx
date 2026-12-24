import {useState} from 'react';
import {cn} from './cn';

export interface CurrencyInputProps {
  /** Amount in major units (dollars, not cents). */
  value?: number;
  defaultValue?: number;
  onChange?: (value: number) => void;
  currency?: string;
  min?: number;
  placeholder?: string;
  disabled?: boolean;
  'aria-label'?: string;
  className?: string;
}

/** Money field — currency symbol prefix, numeric input, two decimals on blur. */
export function CurrencyInput({
  value,
  defaultValue,
  onChange,
  currency = '$',
  min = 0,
  placeholder = '0.00',
  disabled,
  'aria-label': ariaLabel = 'Amount',
  className,
}: CurrencyInputProps) {
  const [internal, setInternal] = useState<number | undefined>(defaultValue);
  const [draft, setDraft] = useState<string | null>(null);
  const current = value ?? internal;

  const shown = draft ?? (current != null ? String(current) : '');

  const commit = () => {
    if (draft == null) return;
    const num = parseFloat(draft.replace(/[^0-9.]/g, ''));
    if (!isNaN(num)) {
      const rounded = Math.max(Math.round(num * 100) / 100, min);
      setInternal(rounded);
      onChange?.(rounded);
    }
    setDraft(null);
  };

  return (
    <span className={cn('relative inline-flex w-full max-w-36 items-center', className)}>
      <span aria-hidden="true" className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-sm text-fg-subtle">{currency}</span>
      <input
        type="text"
        inputMode="decimal"
        aria-label={ariaLabel}
        disabled={disabled}
        placeholder={placeholder}
        value={shown}
        onChange={(e) => setDraft(e.target.value)}
        onBlur={commit}
        onKeyDown={(e) => { if (e.key === 'Enter') commit(); }}
        className={cn(
          'h-10 w-full rounded-md border border-border bg-surface pl-7 pr-3 text-md tabular-nums text-fg outline-none transition-colors',
          'placeholder:text-fg-subtle focus-visible:ring-2 focus-visible:ring-accent',
          'disabled:cursor-not-allowed disabled:opacity-60',
        )}
      />
    </span>
  );
}
