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

/** In-flight uploads in one grouped, scrollable box — rows divided by hairlines,
 *  progress as an ambient tone wash filling behind the row rather than a strip.
 *  Caps at ~5 rows then scrolls; override the cap through className. */
export function UploadQueue({items, onRemove, onRetry, className}: UploadQueueProps) {
  if (!items.length) return null;
  return (
    <ul
      className={cn(
        'max-h-48 w-full max-w-md list-none overflow-y-auto rounded-lg border border-border bg-surface p-0',
        'divide-y divide-border-soft',
        className,
      )}>
      {items.map((item) => {
        const errored = item.progress === -1 || !!item.error;
        const doneItem = item.progress === 100;
        const fill = errored ? 100 : (item.progress ?? 0);
        return (
          <li key={item.id} className="relative">
            {/* ambient progress wash — translucent tone fill behind the content;
                decorative, the textual status carries the accessible value */}
            <div
              aria-hidden="true"
              className={cn(
                'pointer-events-none absolute inset-y-0 left-0 transition-[width] motion-reduce:transition-none',
                errored ? 'bg-danger-soft' : doneItem ? 'bg-success-soft' : 'bg-accent-soft',
              )}
              style={{width: `${fill}%`}}
            />
            <div className="relative flex items-center gap-2.5 px-3 py-2">
              <svg width="15" height="15" viewBox="0 0 16 16" fill="none" aria-hidden="true"
                className={cn('shrink-0', errored ? 'text-danger-text' : 'text-fg-subtle')}>
                <rect x="2.5" y="1.5" width="11" height="13" rx="1.5" stroke="currentColor" strokeWidth="1.5" />
                <path d="M5.5 5.5h5M5.5 8h5M5.5 10.5h3" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round" />
              </svg>
              <span className="min-w-0 flex-1 truncate text-sm font-medium text-fg">{item.name}</span>
              {item.size != null && (
                <span className="shrink-0 text-xs tabular-nums text-fg-subtle">{formatBytes(item.size)}</span>
              )}
              <span
                title={errored ? item.error : undefined}
                className={cn(
                  'shrink-0 text-xs tabular-nums',
                  errored ? 'max-w-28 truncate text-danger-text' : 'text-fg-subtle',
                )}>
                {errored ? (item.error ?? 'Failed')
                  : doneItem ? 'Done'
                  : item.progress != null ? `${item.progress}%`
                  : 'Queued'}
              </span>
              {errored && onRetry && (
                <button
                  type="button"
                  onClick={() => onRetry(item.id)}
                  className="shrink-0 cursor-pointer rounded-md px-1.5 py-0.5 text-xs font-medium text-accent-text transition-colors hover:bg-subtle focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent">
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
                  className="-my-1 h-6 w-6 shrink-0">
                  <svg width="10" height="10" viewBox="0 0 10 10" fill="none" aria-hidden="true">
                    <path d="M1 1l8 8M9 1L1 9" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                  </svg>
                </IconButton>
              )}
            </div>
          </li>
        );
      })}
    </ul>
  );
}
