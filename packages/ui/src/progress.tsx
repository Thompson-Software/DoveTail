import type {HTMLAttributes, ReactNode} from 'react';
import {cn} from './cn';

export interface ProgressProps extends HTMLAttributes<HTMLDivElement> {
  /** 0–100. Clamped; values outside the range are pulled into it. */
  value?: number;
  /** Optional label row — shows the percentage at the right when set. */
  label?: ReactNode;
  /** Accessible label for the progressbar. */
  'aria-label'?: string;
}

export function Progress({value = 0, label, className, ...rest}: ProgressProps) {
  const pct = Math.min(100, Math.max(0, value));
  const bar = (
    <div
      role="progressbar"
      aria-valuenow={Math.round(pct)}
      aria-valuemin={0}
      aria-valuemax={100}
      className="h-2 w-full overflow-hidden rounded-full bg-track"
      {...rest}>
      <div
        className="h-full rounded-full bg-accent transition-[width] motion-reduce:transition-none"
        style={{width: `${pct}%`}}
      />
    </div>
  );

  if (!label) return bar;

  return (
    <div className={cn('flex flex-col gap-1.5', className)}>
      <div className="flex items-center justify-between text-sm">
        <span className="text-fg-muted">{label}</span>
        <span className="font-medium text-fg">{Math.round(pct)}%</span>
      </div>
      {bar}
    </div>
  );
}
