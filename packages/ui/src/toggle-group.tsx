import {useState} from 'react';
import type {ReactNode} from 'react';
import {cn} from './cn';

export interface ToggleGroupItem {
  value: string;
  label: ReactNode;
  'aria-label'?: string;
  disabled?: boolean;
}

export interface ToggleGroupProps {
  items: ToggleGroupItem[];
  /** single = radio behavior, multiple = independent toggles. */
  type?: 'single' | 'multiple';
  value?: string[];
  defaultValue?: string[];
  onChange?: (value: string[]) => void;
  'aria-label'?: string;
  className?: string;
}

/** Row of joined toggle buttons — text formatting controls, view modes. */
export function ToggleGroup({
  items,
  type = 'single',
  value,
  defaultValue = [],
  onChange,
  'aria-label': ariaLabel,
  className,
}: ToggleGroupProps) {
  const [internal, setInternal] = useState<string[]>(defaultValue);
  const current = value ?? internal;

  const toggle = (v: string) => {
    let next: string[];
    if (type === 'single') {
      next = current.includes(v) ? [] : [v];
    } else {
      next = current.includes(v) ? current.filter((x) => x !== v) : [...current, v];
    }
    setInternal(next);
    onChange?.(next);
  };

  return (
    <div role="group" aria-label={ariaLabel} className={cn('inline-flex items-center rounded-md border border-border bg-surface p-0.5', className)}>
      {items.map((item) => {
        const pressed = current.includes(item.value);
        return (
          <button
            key={item.value}
            type="button"
            aria-label={item['aria-label'] ?? (typeof item.label === 'string' ? item.label : item.value)}
            aria-pressed={pressed}
            disabled={item.disabled}
            onClick={() => toggle(item.value)}
            className={cn(
              'flex min-h-8 min-w-8 cursor-pointer items-center justify-center rounded px-2 text-sm font-medium transition-colors motion-reduce:transition-none',
              'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent',
              'disabled:cursor-not-allowed disabled:opacity-50',
              pressed ? 'bg-subtle text-fg shadow-inset' : 'text-fg-muted hover:text-fg',
            )}>
            {item.label}
          </button>
        );
      })}
    </div>
  );
}
