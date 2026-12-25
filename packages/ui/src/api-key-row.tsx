import {useState} from 'react';
import {cn} from './cn';
import {maskValue} from './mask';
import {Badge} from './badge';
import {CopyButton} from './copy-button';
import {IconButton} from './icon-button';

export interface ApiKeyRowProps {
  name: string;
  /** Full key — masked at rest (first/last 4 visible), revealed on demand. */
  keyValue: string;
  created?: string;
  lastUsed?: string;
  /** e.g. "live" | "test". */
  scope?: string;
  onRevoke?: () => void;
  className?: string;
}

/** API key list row — masked value, copy, metadata, revoke. */
export function ApiKeyRow({name, keyValue, created, lastUsed, scope, onRevoke, className}: ApiKeyRowProps) {
  const [revealed, setRevealed] = useState(false);

  return (
    <div className={cn('flex flex-wrap items-center gap-3 rounded-lg border border-border bg-surface px-4 py-3', className)}>
      <div className="flex min-w-0 flex-1 flex-col gap-0.5">
        <span className="flex items-center gap-2 text-sm font-medium text-fg">
          {name}
          {scope && <Badge size="sm" tone={scope === 'live' ? 'warning' : 'neutral'}>{scope}</Badge>}
        </span>
        <code className="font-mono text-xs text-fg-muted">
          {revealed ? keyValue : maskValue(keyValue)}
        </code>
      </div>
      <div className="hidden flex-col text-right text-xs text-fg-subtle sm:flex">
        {created && <span>Created {created}</span>}
        {lastUsed && <span>Used {lastUsed}</span>}
      </div>
      <div className="flex items-center gap-1">
        <IconButton
          variant="ghost" size="sm"
          aria-label={revealed ? 'Hide key' : 'Reveal key'}
          onClick={() => setRevealed(!revealed)}>
          <svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true">
            <path d="M1.5 8c.8-2.5 3.4-4.5 6.5-4.5s5.7 2 6.5 4.5c-.8 2.5-3.4 4.5-6.5 4.5S2.3 10.5 1.5 8z" stroke="currentColor" strokeWidth="1.5" />
            <circle cx="8" cy="8" r="2" stroke="currentColor" strokeWidth="1.5" />
          </svg>
        </IconButton>
        <CopyButton value={keyValue} size="sm" />
        {onRevoke && (
          <IconButton
            variant="ghost" size="sm"
            aria-label={`Revoke ${name}`}
            tooltip="Revoke"
            onClick={onRevoke}
            className="text-danger-text hover:bg-danger-soft">
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
              <path d="M2 3.5h10M5.5 3V2a1 1 0 011-1h1a1 1 0 011 1v1M3.5 3.5l.5 8a1.5 1.5 0 001.5 1.5h3a1.5 1.5 0 001.5-1.5l.5-8" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </IconButton>
        )}
      </div>
    </div>
  );
}
