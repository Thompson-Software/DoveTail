import type {ReactNode} from 'react';
import {cn} from './cn';
import {Badge} from './badge';
import type {BadgeTone} from './badge';
import {EmptyState} from './empty-state';

export type InboxUrgency = 'low' | 'normal' | 'high' | 'critical';

const urgencyMeta: Record<InboxUrgency, {tone: BadgeTone; label: string}> = {
  critical: {tone: 'danger', label: 'Critical'},
  high: {tone: 'warning', label: 'High'},
  normal: {tone: 'info', label: 'Normal'},
  low: {tone: 'neutral', label: 'Low'},
};

export interface InboxItem {
  id: string;
  /** What is blocked — short, scannable. */
  title: ReactNode;
  detail?: ReactNode;
  /** Which agent or pipeline needs the answer. */
  agent?: ReactNode;
  /** Sort order is the consumer's job — pass items urgency-first. */
  urgency?: InboxUrgency;
  /** Age of the request, e.g. "12m ago". */
  time?: ReactNode;
  /** Inline answer controls — buttons, a small form, a link. */
  actions?: ReactNode;
}

export interface AgentInboxProps {
  items: InboxItem[];
  /** Optional heading — e.g. a live "3 need you" count. */
  title?: ReactNode;
  emptyTitle?: ReactNode;
  emptyDescription?: ReactNode;
  className?: string;
}

/** Everything blocked on a person — urgency-ordered, answerable in the row.
 *  Each item's `actions` slot carries its own controls. */
export function AgentInbox({
  items,
  title,
  emptyTitle = 'Nothing needs you',
  emptyDescription = 'Runs that require a human answer will appear here.',
  className,
}: AgentInboxProps) {
  if (items.length === 0) {
    return (
      <div className={cn('rounded-lg border border-border bg-surface', className)}>
        <EmptyState size="sm" title={emptyTitle} description={emptyDescription} />
      </div>
    );
  }

  return (
    <div className={className}>
      {title && <div className="mb-2 text-sm font-medium text-fg">{title}</div>}
      <ul className="flex flex-col divide-y divide-border-soft overflow-hidden rounded-lg border border-border bg-surface">
        {items.map((item) => {
          const urgency = item.urgency ?? 'normal';
          const meta = urgencyMeta[urgency];
          return (
            <li key={item.id} className="flex items-start gap-3 px-4 py-3">
              <span className="flex min-w-0 flex-1 flex-col gap-0.5">
                <span className="flex flex-wrap items-center gap-2">
                  <Badge tone={meta.tone} size="sm">
                    {meta.label}
                  </Badge>
                  <span className="text-sm font-medium text-fg">{item.title}</span>
                </span>
                {item.detail && <span className="text-sm text-fg-muted">{item.detail}</span>}
                {(item.agent || item.time) && (
                  <span className="text-xs text-fg-subtle">
                    {[item.agent && `Agent: ${item.agent}`, item.time].filter(Boolean).join(' · ')}
                  </span>
                )}
              </span>
              {item.actions && <span className="flex shrink-0 items-center gap-2 self-center">{item.actions}</span>}
            </li>
          );
        })}
      </ul>
    </div>
  );
}
