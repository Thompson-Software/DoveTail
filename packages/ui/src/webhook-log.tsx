import {cn} from './cn';
import {Badge} from './badge';

export interface WebhookEvent {
  id: string;
  /** Event type — "invoice.paid". */
  type: string;
  /** HTTP status of the delivery. */
  status: number;
  time: string;
  duration?: string;
}

export interface WebhookLogProps {
  events: WebhookEvent[];
  /** Row click — open payload details. */
  onSelect?: (id: string) => void;
  selectedId?: string;
  className?: string;
}

/** Delivery log — event type, status pill, timestamp. */
export function WebhookLog({events, onSelect, selectedId, className}: WebhookLogProps) {
  return (
    <ul className={cn('flex w-full max-w-lg list-none flex-col divide-y divide-border-soft rounded-xl border border-border bg-surface p-0 font-mono text-sm', className)}>
      {events.map((event) => {
        const ok = event.status >= 200 && event.status < 300;
        return (
          <li key={event.id}>
            <button
              type="button"
              onClick={() => onSelect?.(event.id)}
              aria-pressed={event.id === selectedId}
              className={cn(
                'flex min-h-10 w-full cursor-pointer items-center gap-3 px-4 py-2.5 text-left transition-colors motion-reduce:transition-none',
                'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-accent',
                event.id === selectedId ? 'bg-accent-soft/50' : 'hover:bg-subtle',
              )}>
              <Badge tone={ok ? 'success' : 'danger'} size="sm">{event.status}</Badge>
              <span className="min-w-0 flex-1 truncate text-fg">{event.type}</span>
              {event.duration && <span className="text-xs text-fg-subtle">{event.duration}</span>}
              <span className="shrink-0 text-xs text-fg-subtle">{event.time}</span>
            </button>
          </li>
        );
      })}
    </ul>
  );
}
