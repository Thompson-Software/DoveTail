import type {ReactNode} from 'react';
import {cn} from './cn';
import {IconButton} from './icon-button';

export interface UploadItem {
  id: string;
  name: string;
  /** Bytes — shown formatted. */
  size?: number;
  /** 0–100; undefined = queued, -1 = error. */
  progress?: number;
  error?: string;
}

export interface UploadQueueProps {
  items: UploadItem[];
  onRemove?: (id: string) => void;
  onRetry?: (id: string) => void;
  className?: string;
}

function formatBytes(bytes: number) {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 ** 2) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / 1024 ** 2).toFixed(1)} MB`;
}

/** List of in-flight uploads — progress bars, error states, remove/retry. */
export function UploadQueue({items, onRemove, onRetry, className}: UploadQueueProps) {
  if (!items.length) return null;
  return (
    <ul className={cn('flex w-full max-w-md list-none flex-col gap-2 p-0', className)}>
      {items.map((item) => {
        const errored = item.progress === -1 || !!item.error;
        const uploading = item.progress != null && item.progress >= 0 && item.progress < 100;
        const doneItem = item.progress === 100;
        return (
          <li
            key={item.id}
            className="flex items-center gap-3 rounded-lg border border-border bg-surface px-3 py-2.5">
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true"
              className={cn('shrink-0', errored ? 'text-danger-text' : 'text-fg-subtle')}>
              <rect x="2.5" y="1.5" width="11" height="13" rx="1.5" stroke="currentColor" strokeWidth="1.5" />
              <path d="M5.5 5.5h5M5.5 8h5M5.5 10.5h3" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round" />
            </svg>
            <div className="flex min-w-0 flex-1 flex-col gap-1">
              <div className="flex items-baseline justify-between gap-2">
                <span className="truncate text-sm font-medium text-fg">{item.name}</span>
                <span className="shrink-0 text-xs tabular-nums text-fg-subtle">
                  {errored ? <span className="text-danger-text">{item.error ?? 'Failed'}</span>
                    : doneItem ? 'Done'
                    : item.progress != null ? `${item.progress}%`
                    : 'Queued'}
                </span>
              </div>
              <div className="h-1 overflow-hidden rounded-full bg-muted">
                <div
                  className={cn(
                    'h-full rounded-full transition-[width] motion-reduce:transition-none',
                    errored ? 'bg-danger' : doneItem ? 'bg-success' : 'bg-accent',
                  )}
                  style={{width: `${errored ? 100 : (item.progress ?? 0)}%`}}
                />
              </div>
              {item.size != null && <span className="text-xs text-fg-subtle">{formatBytes(item.size)}</span>}
            </div>
            {errored && onRetry && (
              <button
                type="button"
                onClick={() => onRetry(item.id)}
                className="shrink-0 cursor-pointer rounded-md px-2 py-1 text-xs font-medium text-accent-text transition-colors hover:bg-subtle focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent">
                Retry
              </button>
            )}
            {onRemove && (
              <IconButton
                variant="ghost"
                size="sm"
                tooltip={null}
                aria-label={`Remove ${item.name}`}
                onClick={() => onRemove(item.id)}
                className="h-7 w-7 shrink-0">
                <svg width="10" height="10" viewBox="0 0 10 10" fill="none" aria-hidden="true">
                  <path d="M1 1l8 8M9 1L1 9" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                </svg>
              </IconButton>
            )}
          </li>
        );
      })}
    </ul>
  );
}
