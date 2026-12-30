import type {ReactNode} from 'react';
import {cn} from './cn';
import {Badge} from './badge';
import {Spinner} from './spinner';

export type CheckStatus = 'queued' | 'running' | 'passed' | 'failed';

export interface CheckItem {
  id: string;
  label: ReactNode;
  /** Small supporting line — command, reason, output. */
  detail?: ReactNode;
  status?: CheckStatus;
  /** True marks the check as run-blocking when it fails. */
  blocking?: boolean;
}

export interface ChecksListProps {
  checks: CheckItem[];
  /** Optional heading — e.g. a live "3 of 5 passed" summary. */
  title?: ReactNode;
  className?: string;
}

function StatusIcon({status}: {status: CheckStatus}) {
  const base = 'flex size-5 shrink-0 items-center justify-center';
  if (status === 'passed') {
    return (
      <span className={cn(base, 'text-success-text')}>
        <svg aria-hidden="true" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="size-4">
          <path d="m3.5 8.5 3 3 6-7" />
        </svg>
      </span>
    );
  }
  if (status === 'failed') {
    return (
      <span className={cn(base, 'text-danger-text')}>
        <svg aria-hidden="true" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" className="size-4">
          <path d="M4 4l8 8M12 4l-8 8" />
        </svg>
      </span>
    );
  }
  if (status === 'running') {
    return (
      <span className={cn(base, 'text-info-text')}>
        <Spinner size="sm" label="Running" />
      </span>
    );
  }
  return (
    <span className={cn(base, 'text-fg-subtle')}>
      <svg aria-hidden="true" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" className="size-3.5">
        <circle cx="8" cy="8" r="5.5" />
      </svg>
    </span>
  );
}

const statusLabel: Record<CheckStatus, string> = {
  queued: 'Queued',
  running: 'Running',
  passed: 'Passed',
  failed: 'Failed',
};

/** Preflight/test rows — queued/running/passed/failed, with blocking vs
 *  advisory severity surfaced on failures. */
export function ChecksList({checks, title, className}: ChecksListProps) {
  return (
    <div className={cn('flex flex-col gap-1', className)}>
      {title && <div className="mb-1 text-sm font-medium text-fg">{title}</div>}
      <ul className="flex flex-col divide-y divide-border-soft overflow-hidden rounded-lg border border-border bg-surface">
        {checks.map((check) => {
          const status = check.status ?? 'queued';
          return (
            <li key={check.id} className="flex items-center gap-3 px-3 py-2.5">
              <StatusIcon status={status} />
              <span className="flex min-w-0 flex-1 flex-col">
                <span className="truncate text-sm text-fg">{check.label}</span>
                {check.detail && <span className="truncate text-xs text-fg-muted">{check.detail}</span>}
              </span>
              <span className="flex shrink-0 items-center gap-2">
                {status === 'failed' && (
                  <Badge tone={check.blocking ? 'danger' : 'warning'} size="sm">
                    {check.blocking ? 'Blocking' : 'Advisory'}
                  </Badge>
                )}
                <span className="text-xs text-fg-subtle">{statusLabel[status]}</span>
              </span>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
