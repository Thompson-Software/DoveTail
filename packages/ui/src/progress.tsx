import type {HTMLAttributes} from 'react';
import {cn} from './cn';

export interface ProgressProps extends HTMLAttributes<HTMLDivElement> {
  /** 0–100. Clamped; values outside the range are pulled into it. */
  value?: number;
  /** Accessible label for the progressbar. */
  'aria-label'?: string;
}

export function Progress({value = 0, className, ...rest}: ProgressProps) {
  const pct = Math.min(100, Math.max(0, value));
  return (
    <div
      role="progressbar"
      aria-valuenow={Math.round(pct)}
      aria-valuemin={0}
      aria-valuemax={100}
      className={cn('h-2 w-full overflow-hidden rounded-full bg-track', className)}
      {...rest}>
      <div
        className="h-full rounded-full bg-accent transition-[width] motion-reduce:transition-none"
        style={{width: `${pct}%`}}
      />
    </div>
  );
}
