import type {ReactNode} from 'react';
import {cn} from './cn';
import {Badge} from './badge';
import type {BadgeTone} from './badge';
import {CopyButton} from './copy-button';

export type ApiMethod = 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE' | 'HEAD' | 'OPTIONS';

const methodTone: Record<ApiMethod, BadgeTone> = {
  GET: 'info',
  POST: 'success',
  PUT: 'warning',
  PATCH: 'warning',
  DELETE: 'danger',
  HEAD: 'neutral',
  OPTIONS: 'neutral',
};

export interface ApiRequestProps {
  method: ApiMethod;
  /** Endpoint path, e.g. "/v1/sessions/{id}". */
  endpoint: ReactNode;
  /** Response status, e.g. 200 — renders a tone-coded badge. */
  status?: number;
  /** Latency, e.g. "182ms". */
  duration?: ReactNode;
  /** Timestamp or trace id, right-aligned. */
  meta?: ReactNode;
  /** Optional expanded body — response payload, headers. */
  children?: ReactNode;
  defaultOpen?: boolean;
  className?: string;
}

function statusTone(status: number): BadgeTone {
  if (status < 300) return 'success';
  if (status < 400) return 'info';
  if (status < 500) return 'warning';
  return 'danger';
}

/** Method/endpoint/status inspector row for developer surfaces — API logs,
 *  request traces, playground responses. Optionally expands to show detail. */
export function ApiRequest({method, endpoint, status, duration, meta, children, defaultOpen = false, className}: ApiRequestProps) {
  const expandable = children != null;
  return (
    <div className={cn('overflow-hidden rounded-lg border border-border bg-surface', className)}>
      <details className="group" open={defaultOpen || undefined}>
        <summary
          className={cn(
            'flex items-center gap-3 px-3 py-2.5',
            expandable
              ? 'cursor-pointer list-none transition hover:bg-subtle [&::-webkit-details-marker]:hidden'
              : 'list-none [&::-webkit-details-marker]:hidden',
          )}>
          <Badge tone={methodTone[method]} size="sm">
            {method}
          </Badge>
          <span className="min-w-0 flex-1 truncate font-mono text-sm text-fg">{endpoint}</span>
          <span className="flex shrink-0 items-center gap-2">
            {status !== undefined && (
              <Badge tone={statusTone(status)} size="sm">
                {status}
              </Badge>
            )}
            {duration && <span className="text-xs tabular-nums text-fg-subtle">{duration}</span>}
            {meta && <span className="text-xs text-fg-subtle">{meta}</span>}
            {/* Copy lives inside <summary> — stop the click or copying expands the row. */}
            <span onClick={(e) => e.stopPropagation()}>
              <CopyButton value={typeof endpoint === 'string' ? endpoint : ''} size="sm" variant="ghost" />
            </span>
          </span>
        </summary>
        {expandable && <div className="border-t border-border-soft px-3 py-3">{children}</div>}
      </details>
    </div>
  );
}
