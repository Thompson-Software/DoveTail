import {useState} from 'react';
import {cn} from './cn';
import {CopyButton} from './copy-button';

export interface EnvVar {
  key: string;
  value: string;
  /** Marks sensitive values — masked by default. */
  secret?: boolean;
  description?: string;
}

export interface EnvVarsProps {
  vars: EnvVar[];
  className?: string;
}

/** .env display — secret masking with per-row reveal, copy buttons. */
export function EnvVars({vars, className}: EnvVarsProps) {
  const [revealed, setRevealed] = useState<Record<string, boolean>>({});

  return (
    <div className={cn('overflow-x-auto rounded-lg border border-border bg-inverse font-mono text-sm', className)}>
      {vars.map((v) => {
        const masked = v.secret && !revealed[v.key];
        return (
          <div key={v.key} className="flex items-center gap-2 border-b border-inverse-fg/10 px-4 py-2 last:border-b-0">
            <span className="shrink-0 text-inverse-fg/90">{v.key}</span>
            <span aria-hidden="true" className="text-inverse-fg/40">=</span>
            <span className={cn('min-w-0 flex-1 truncate', masked ? 'text-inverse-fg/40' : 'text-inverse-fg/80')}>
              {masked ? '••••••••' : v.value}
            </span>
            {v.secret && (
              <button
                type="button"
                aria-label={masked ? `Reveal ${v.key}` : `Hide ${v.key}`}
                onClick={() => setRevealed((r) => ({...r, [v.key]: !r[v.key]}))}
                className="inline-flex min-h-6 shrink-0 cursor-pointer items-center rounded-sm px-1 text-xs text-inverse-fg/50 transition-colors hover:text-inverse-fg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent">
                {masked ? 'show' : 'hide'}
              </button>
            )}
            <CopyButton
              value={`${v.key}=${v.value}`}
              size="sm"
              aria-label={`Copy ${v.key}`}
              className="h-6 w-6 shrink-0 text-inverse-fg/50 hover:bg-inverse-fg/10"
            />
          </div>
        );
      })}
    </div>
  );
}
