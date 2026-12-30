import type {ReactNode} from 'react';
import {UsageMeter} from './usage-meter';

export interface ContextMeterProps {
  /** Tokens currently in the context window. */
  value: number;
  /** Window size in tokens. */
  max: number;
  /** Model or window label — defaults to "Context". */
  label?: ReactNode;
  /** Trailing action slot — forwarded to UsageMeter. */
  action?: ReactNode;
  className?: string;
}

function kfmt(n: number): string {
  if (n >= 1_000_000) return `${(n / 1_000_000).toFixed(n % 1_000_000 ? 1 : 0)}M`;
  if (n >= 1_000) return `${Math.round(n / 100) / 10}k`;
  return String(n);
}

/** Context-window fill for an assistant session — a UsageMeter specialized
 *  for tokens: compact k-formatted readout, warning tones tuned for windows
 *  (warning at 60%, danger at 85%). Composition, not a fork. */
export function ContextMeter({value, max, label = 'Context', action, className}: ContextMeterProps) {
  return (
    <UsageMeter
      value={value}
      max={max}
      label={label}
      unit="tokens"
      warnAt={60}
      dangerAt={85}
      action={action}
      format={kfmt}
      className={className}
    />
  );
}
