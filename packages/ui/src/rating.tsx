import {useState} from 'react';
import {cn} from './cn';

export interface RatingProps {
  value?: number;
  defaultValue?: number;
  max?: number;
  onChange?: (value: number) => void;
  /** Disables interaction — for display. */
  readOnly?: boolean;
  size?: 'sm' | 'md' | 'lg';
  'aria-label'?: string;
  className?: string;
}

const sizes = {sm: 14, md: 18, lg: 24};

function Star({filled, half, size}: {filled?: boolean; half?: boolean; size: number}) {
  return (
    <svg width={size} height={size} viewBox="0 0 20 20" aria-hidden="true"
      className={filled || half ? 'text-warning' : 'text-border'}>
      {half ? (
        <>
          <defs>
            <linearGradient id="half-star">
              <stop offset="50%" stopColor="currentColor" />
              <stop offset="50%" stopColor="var(--dt-border)" />
            </linearGradient>
          </defs>
          <path fill="url(#half-star)" d="M10 1.5l2.6 5.3 5.9.9-4.3 4.1 1 5.9L10 14.9l-5.2 2.8 1-5.9L1.5 7.7l5.9-.9L10 1.5z" />
        </>
      ) : (
        <path fill="currentColor" d="M10 1.5l2.6 5.3 5.9.9-4.3 4.1 1 5.9L10 14.9l-5.2 2.8 1-5.9L1.5 7.7l5.9-.9L10 1.5z" />
      )}
    </svg>
  );
}

/** Star rating — interactive radiogroup or readOnly display. */
export function Rating({
  value,
  defaultValue = 0,
  max = 5,
  onChange,
  readOnly = false,
  size = 'md',
  'aria-label': ariaLabel = 'Rating',
  className,
}: RatingProps) {
  const [internal, setInternal] = useState(defaultValue);
  const [hover, setHover] = useState(0);
  const current = value ?? internal;
  const shown = hover || current;

  return (
    <div
      role={readOnly ? 'img' : 'radiogroup'}
      aria-label={`${ariaLabel}: ${current} of ${max}`}
      className={cn('inline-flex items-center gap-0.5', className)}>
      {Array.from({length: max}, (_, i) => {
        const n = i + 1;
        const filled = n <= shown;
        const half = !filled && n - 0.5 <= shown;
        if (readOnly) {
          return <Star key={n} filled={filled} half={half} size={sizes[size]} />;
        }
        return (
          <button
            key={n}
            type="button"
            role="radio"
            aria-checked={n === current}
            aria-label={`${n} star${n > 1 ? 's' : ''}`}
            onClick={() => { setInternal(n); onChange?.(n); }}
            onMouseEnter={() => setHover(n)}
            onMouseLeave={() => setHover(0)}
            className="cursor-pointer rounded-sm transition-transform hover:scale-110 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent motion-reduce:transition-none motion-reduce:hover:scale-100">
            <Star filled={filled} half={half} size={sizes[size]} />
          </button>
        );
      })}
    </div>
  );
}
