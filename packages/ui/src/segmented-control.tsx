import {useId, useState} from 'react';
import type {ReactNode} from 'react';
import {cn} from './cn';

export interface SegmentedControlOption {
  value: string;
  label: ReactNode;
  icon?: ReactNode;
  disabled?: boolean;
}

export interface SegmentedControlProps {
  options: SegmentedControlOption[];
  value?: string;
  defaultValue?: string;
  onChange?: (value: string) => void;
  size?: 'sm' | 'md';
  fullWidth?: boolean;
  'aria-label'?: string;
  className?: string;
}

/** iOS-style segmented picker — radiogroup semantics, sliding selection. */
export function SegmentedControl({
  options,
  value,
  defaultValue,
  onChange,
  size = 'md',
  fullWidth = false,
  'aria-label': ariaLabel,
  className,
}: SegmentedControlProps) {
  const [internal, setInternal] = useState(defaultValue ?? options[0]?.value);
  const current = value ?? internal;
  const name = useId();

  return (
    <div
      role="radiogroup"
      aria-label={ariaLabel}
      className={cn(
        'inline-flex items-center gap-0.5 rounded-lg border border-border-soft bg-subtle p-0.5',
        fullWidth && 'flex w-full',
        className,
      )}>
      {options.map((opt) => {
        const selected = opt.value === current;
        return (
          <label
            key={opt.value}
            className={cn(
              'flex min-h-7 min-w-0 flex-1 cursor-pointer items-center justify-center gap-1.5 whitespace-nowrap rounded-md px-3 text-sm font-medium transition-colors motion-reduce:transition-none',
              size === 'sm' ? 'min-h-6 px-2 text-xs' : 'min-h-7 px-3 text-sm',
              selected ? 'bg-surface text-fg shadow-xs' : 'text-fg-muted hover:text-fg',
              opt.disabled && 'cursor-not-allowed opacity-50',
            )}>
            <input
              type="radio"
              name={name}
              value={opt.value}
              checked={selected}
              disabled={opt.disabled}
              onChange={() => {
                setInternal(opt.value);
                onChange?.(opt.value);
              }}
              className="sr-only"
            />
            {opt.icon}
            <span className="min-w-0 truncate">{opt.label}</span>
          </label>
        );
      })}
    </div>
  );
}
