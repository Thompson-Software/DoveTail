import {useState} from 'react';
import {cn} from './cn';

export interface LikertScaleProps {
  /** End labels, e.g. ['Strongly disagree', 'Strongly agree']. */
  labels?: [string, string];
  points?: number;
  value?: number;
  defaultValue?: number;
  onChange?: (value: number) => void;
  'aria-label'?: string;
  className?: string;
}

/** Survey agreement scale — N radio points between two end labels. */
export function LikertScale({
  labels = ['Disagree', 'Agree'],
  points = 5,
  value,
  defaultValue,
  onChange,
  'aria-label': ariaLabel = 'Rating scale',
  className,
}: LikertScaleProps) {
  const [internal, setInternal] = useState<number | undefined>(defaultValue);
  const current = value ?? internal;

  return (
    <div role="radiogroup" aria-label={ariaLabel} className={cn('flex items-center gap-3', className)}>
      <span className="min-w-16 text-right text-xs text-fg-muted">{labels[0]}</span>
      {Array.from({length: points}, (_, i) => {
        const n = i + 1;
        const selected = n === current;
        const size = Math.max(26, 32 - Math.abs(i - (points - 1) / 2) * 3);
        return (
          <button
            key={n}
            type="button"
            role="radio"
            aria-checked={selected}
            aria-label={`${n} of ${points}`}
            onClick={() => { setInternal(n); onChange?.(n); }}
            style={{width: size, height: size}}
            className={cn(
              'shrink-0 cursor-pointer rounded-full border-2 transition-colors motion-reduce:transition-none',
              'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-bg',
              selected ? 'border-accent bg-accent' : 'border-border bg-surface hover:border-accent',
            )}
          />
        );
      })}
      <span className="min-w-16 text-xs text-fg-muted">{labels[1]}</span>
    </div>
  );
}
