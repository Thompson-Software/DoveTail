import {useState} from 'react';
import {cn} from './cn';
import {inputBase, inputFocus, inputSizes} from './input-styles';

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
          inputBase,
          inputFocus,
          'w-full tabular-nums',
          inputSizes.md,
          // Directional padding must follow the size shorthand — tailwind-merge
          // drops whichever comes first, so pl-7 before px-* never reaches the DOM.
          'pl-7',
        )}
      />
    </span>
  );
}
