import {useState} from 'react';
import {cn} from './cn';
import {IconButton} from './icon-button';

export interface QuantityStepperProps {
  value?: number;
  defaultValue?: number;
  min?: number;
  max?: number;
  step?: number;
  onChange?: (value: number) => void;
  disabled?: boolean;
  'aria-label'?: string;
  className?: string;
}

/** Numeric stepper with −/+ buttons — quantities, seat counts, cart items. */
export function QuantityStepper({
  value,
  defaultValue = 1,
  min = 0,
  max = 99,
  step = 1,
  onChange,
  disabled,
  'aria-label': ariaLabel = 'Quantity',
  className,
}: QuantityStepperProps) {
  const [internal, setInternal] = useState(defaultValue);
  const current = value ?? internal;

  const set = (v: number) => {
    const clamped = Math.min(Math.max(v, min), max);
    setInternal(clamped);
    onChange?.(clamped);
  };

  return (
    <span className={cn('inline-flex items-center rounded-md border border-border bg-surface', className)}>
      <IconButton
        variant="ghost"
        size="sm"
        tooltip={null}
        aria-label="Decrease"
        disabled={disabled || current <= min}
        onClick={() => set(current - step)}
        className="rounded-r-none">
        <svg width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden="true"><path d="M2 6h8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" /></svg>
      </IconButton>
      <span
        role="spinbutton"
        aria-label={ariaLabel}
        aria-valuenow={current}
        aria-valuemin={min}
        aria-valuemax={max}
        className="min-w-10 border-x border-border-soft px-2 py-1.5 text-center text-sm font-medium tabular-nums text-fg">
        {current}
      </span>
      <IconButton
        variant="ghost"
        size="sm"
        tooltip={null}
        aria-label="Increase"
        disabled={disabled || current >= max}
        onClick={() => set(current + step)}
        className="rounded-l-none">
        <svg width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden="true"><path d="M6 2v8M2 6h8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" /></svg>
      </IconButton>
    </span>
  );
}
