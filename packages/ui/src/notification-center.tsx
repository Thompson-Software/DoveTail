import type {ReactNode} from 'react';
import {cn} from './cn';
import {Button} from './button';
import {Popover} from './popover';

export interface NotificationItem {
  id: string;
  title: ReactNode;
  description?: ReactNode;
  time?: ReactNode;
  unread?: boolean;
  icon?: ReactNode;
  onClick?: () => void;
}

export interface NotificationCenterProps {
  /** The bell trigger element. */
  trigger: Parameters<typeof Popover>[0]['trigger'];
  items: NotificationItem[];
  /** Header action, e.g. "Mark all read". */
  onMarkAllRead?: () => void;
  emptyMessage?: ReactNode;
  className?: string;
}

/** Bell-triggered inbox popover — unread dots, timestamps, mark-all-read. */
export function NotificationCenter({trigger, items, onMarkAllRead, emptyMessage = 'All caught up.', className}: NotificationCenterProps) {
  return (
    <Popover trigger={trigger} align="end" className={cn('w-80 p-0', className)}>
      <div className="flex items-center justify-between border-b border-border-soft px-4 py-2.5">
        <span className="text-sm font-semibold text-fg">Notifications</span>
        {onMarkAllRead && items.some((i) => i.unread) && (
          <Button variant="ghost" size="sm" className="h-7 px-2 text-xs" onClick={onMarkAllRead}>
            Mark all read
          </Button>
        )}
      </div>
      <div className="max-h-80 overflow-y-auto p-1.5">
        {items.length === 0 && (
          <div className="px-3 py-8 text-center text-sm text-fg-muted">{emptyMessage}</div>
        )}
        {items.map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={item.onClick}
            className="flex min-h-10 w-full cursor-pointer items-start gap-3 rounded-md px-2.5 py-2.5 text-left transition-colors hover:bg-subtle focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent">
            {item.icon && <span aria-hidden="true" className="flex h-5 shrink-0 items-center text-fg-subtle">{item.icon}</span>}
            <span className="flex min-w-0 flex-1 flex-col gap-0.5">
              <span className="flex items-center gap-2">
                <span className={cn('flex-1 truncate text-sm', item.unread ? 'font-semibold text-fg' : 'text-fg')}>
                  {item.title}
                </span>
                {item.unread && <span aria-label="Unread" className="size-2 shrink-0 rounded-full bg-accent" />}
              </span>
              {item.description && <span className="line-clamp-2 text-xs text-fg-muted">{item.description}</span>}
              {item.time && <span className="text-xs text-fg-subtle">{item.time}</span>}
            </span>
          </button>
        ))}
      </div>
    </Popover>
  );
}
