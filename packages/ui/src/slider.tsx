import {useState} from 'react';
import type {Ref} from 'react';
import {cn} from './cn';

export interface SliderProps {
  value?: number;
  defaultValue?: number;
  min?: number;
  max?: number;
  step?: number;
  onChange?: (value: number) => void;
  /** Shows the current value at the end. */
  showValue?: boolean;
  /** Formats the displayed value. */
  format?: (value: number) => string;
  disabled?: boolean;
  'aria-label'?: string;
  className?: string;
  ref?: Ref<HTMLInputElement>;
}

/** Range input styled to tokens — accent track fill via background-size trick. */
export function Slider({
  value,
  defaultValue = 0,
  min = 0,
  max = 100,
  step = 1,
  onChange,
  showValue = false,
  format = (v) => String(v),
  disabled,
  'aria-label': ariaLabel,
  className,
  ref,
}: SliderProps) {
  const [internal, setInternal] = useState(defaultValue);
  const current = value ?? internal;
  const pct = ((current - min) / (max - min)) * 100;

  return (
    <span className={cn('inline-flex min-w-40 items-center gap-3', className)}>
      <input
        ref={ref}
        type="range"
        role="slider"
        aria-label={ariaLabel}
        aria-valuemin={min}
        aria-valuemax={max}
        aria-valuenow={current}
        min={min}
        max={max}
        step={step}
        disabled={disabled}
        value={current}
        onChange={(e) => { setInternal(e.target.valueAsNumber); onChange?.(e.target.valueAsNumber); }}
        className={cn(
          'h-6 w-full cursor-pointer appearance-none rounded-full bg-transparent outline-none',
          'focus-visible:ring-2 focus-visible:ring-accent disabled:cursor-not-allowed disabled:opacity-50',
          '[&::-webkit-slider-thumb]:size-4 [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:rounded-full',
          '[&::-webkit-slider-thumb]:bg-surface [&::-webkit-slider-thumb]:border-2 [&::-webkit-slider-thumb]:border-accent [&::-webkit-slider-thumb]:shadow-xs',
          '[&::-moz-range-thumb]:size-4 [&::-moz-range-thumb]:rounded-full [&::-moz-range-thumb]:bg-surface [&::-moz-range-thumb]:border-2 [&::-moz-range-thumb]:border-accent',
        )}
        style={{
          background: `linear-gradient(to right, var(--dt-accent) ${pct}%, var(--dt-muted) ${pct}%) center / 100% 6px no-repeat`,
        }}
      />
      {showValue && (
        <span className="min-w-8 text-right text-sm font-medium tabular-nums text-fg-muted">{format(current)}</span>
      )}
    </span>
  );
}
