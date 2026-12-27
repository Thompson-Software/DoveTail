import type {ReactNode} from 'react';
import {cn} from './cn';
import {RollingNumber} from './rolling-number';

export interface TokenCounterProps {
  /** Tokens consumed — tweens when it changes. */
  tokens: number;
  /** Dollar cost — shown after the count when given. */
  cost?: number;
  /** Leading label — "Tokens", "This chat", a model name. */
  label?: ReactNode;
  className?: string;
}

/** Live token/cost readout for composers, responses, and run footers.
 *  Numbers roll when they change; the app owns the accounting. */
export function TokenCounter({tokens, cost, label = 'Tokens', className}: TokenCounterProps) {
  return (
    <span className={cn('inline-flex items-center gap-1.5 text-xs tabular-nums text-fg-subtle', className)}>
      <svg width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden="true">
        <path d="M2 2h8v8H2z" stroke="currentColor" strokeWidth="1.2" strokeLinejoin="round" />
        <path d="M4.5 4.5h3v1h-3zM4.5 6.5h2v1h-2z" fill="currentColor" />
      </svg>
      {label && <span>{label}</span>}
      <RollingNumber value={tokens} className="font-medium text-fg-muted" />
      {cost !== undefined && (
        <span className="text-fg-subtle">
          · <RollingNumber value={cost} format={(v) => `$${v < 0.01 ? v.toFixed(4) : v.toFixed(2)}`} className="font-medium text-fg-muted" />
        </span>
      )}
    </span>
  );
}
