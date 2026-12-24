import {useEffect, useState} from 'react';
import {cn} from './cn';

export interface CountdownTimerProps {
  /** Target time. */
  to: Date | number;
  onComplete?: () => void;
  /** Compact "2d 4h" style vs segmented boxes. */
  variant?: 'segments' | 'inline';
  className?: string;
}

function parts(ms: number) {
  const s = Math.max(0, Math.floor(ms / 1000));
  return {
    d: Math.floor(s / 86400),
    h: Math.floor((s % 86400) / 3600),
    m: Math.floor((s % 3600) / 60),
    s: s % 60,
  };
}

/** Live countdown — for launches, deadlines, trial ends. */
export function CountdownTimer({to, onComplete, variant = 'segments', className}: CountdownTimerProps) {
  const target = typeof to === 'number' ? to : to.getTime();
  const [now, setNow] = useState(() => Date.now());

  useEffect(() => {
    const t = setInterval(() => {
      setNow(Date.now());
      if (Date.now() >= target) {
        clearInterval(t);
        onComplete?.();
      }
    }, 1000);
    return () => clearInterval(t);
  }, [target, onComplete]);

  const {d, h, m, s} = parts(target - now);
  const pad = (n: number) => String(n).padStart(2, '0');

  if (variant === 'inline') {
    return (
      <span aria-live="off" className={cn('font-medium tabular-nums text-fg', className)}>
        {d > 0 && `${d}d `}{pad(h)}:{pad(m)}:{pad(s)}
      </span>
    );
  }

  const segments: [string, number][] = [
    ...(d > 0 ? [['days', d] as [string, number]] : []),
    ['hours', h],
    ['min', m],
    ['sec', s],
  ];

  return (
    <div role="timer" aria-live="off" className={cn('flex items-start gap-2', className)}>
      {segments.map(([label, val], i) => (
        <span key={label} className="flex items-center gap-2">
          {i > 0 && <span aria-hidden="true" className="pb-4 text-lg font-semibold text-fg-subtle">:</span>}
          <span className="flex flex-col items-center gap-1">
            <span className="flex h-11 min-w-11 items-center justify-center rounded-lg border border-border bg-surface px-2 text-xl font-semibold tabular-nums text-fg shadow-xs">
              {pad(val)}
            </span>
            <span className="text-xs font-medium uppercase tracking-wide text-fg-subtle">{label}</span>
          </span>
        </span>
      ))}
    </div>
  );
}
