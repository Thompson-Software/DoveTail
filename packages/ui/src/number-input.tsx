import {useState} from 'react';
import {cn} from './cn';

export interface NumberInputProps {
  value?: number;
  defaultValue?: number;
  min?: number;
  max?: number;
  step?: number;
  onChange?: (value: number) => void;
  /** Unit suffix shown inside the field. */
  unit?: string;
  placeholder?: string;
  disabled?: boolean;
  'aria-label'?: string;
  className?: string;
}

/** Numeric field with stepper arrows and optional unit suffix. */
export function NumberInput({
  value,
  defaultValue,
  min,
  max,
  step = 1,
  onChange,
  unit,
  placeholder,
  disabled,
  'aria-label': ariaLabel,
  className,
}: NumberInputProps) {
  const [internal, setInternal] = useState<number | undefined>(defaultValue);
  const current = value ?? internal;

  const set = (v: number | undefined) => {
    if (v != null) {
      if (min != null) v = Math.max(v, min);
      if (max != null) v = Math.min(v, max);
    }
    setInternal(v);
    if (v != null) onChange?.(v);
  };

  return (
    <span className={cn('relative inline-flex w-full max-w-36 items-center', className)}>
      <input
        type="number"
        inputMode="decimal"
        aria-label={ariaLabel}
        min={min}
        max={max}
        step={step}
        disabled={disabled}
        placeholder={placeholder}
        value={current ?? ''}
        onChange={(e) => set(e.target.value === '' ? undefined : e.target.valueAsNumber)}
        className={cn(
          'h-10 w-full rounded-md border border-border bg-surface px-3 text-md tabular-nums text-fg outline-none transition-colors',
          'placeholder:text-fg-subtle focus-visible:ring-2 focus-visible:ring-accent',
          'disabled:cursor-not-allowed disabled:opacity-60',
          '[appearance:textfield] [&::-webkit-inner-spin-button]:hidden [&::-webkit-outer-spin-button]:hidden',
          unit && 'pr-10',
        )}
      />
      {unit && (
        <span aria-hidden="true" className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-sm text-fg-subtle">{unit}</span>
      )}
    </span>
  );
}
