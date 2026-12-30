import type {ReactNode} from 'react';
import {Avatar, cn} from '@dovetail/ui';

export interface ActivityItem {
  id: string;
  actor: string;
  actorSrc?: string;
  /** What happened — e.g. "merged", "invited 3 teammates to". */
  action: ReactNode;
  /** Optional object of the action — rendered emphasized. */
  target?: ReactNode;
  time: ReactNode;
}

export interface ActivityGroup {
  /** Divider label — usually "Today", "Yesterday", or a date. */
  label: ReactNode;
  items: ActivityItem[];
}

export interface ActivityFeedProps {
  groups: ActivityGroup[];
  className?: string;
}

/** Activity feed — actor/verb/object rows grouped under time dividers.
 *  For linear status history use `Timeline` instead; this is people-centric. */
export function ActivityFeed({groups, className}: ActivityFeedProps) {
  return (
    <div className={cn('flex flex-col gap-6', className)}>
      {groups.map((group, gi) => (
        <section key={gi} className="flex flex-col gap-1">
          <h3 className="m-0 pb-2 text-sm font-medium text-fg-subtle">{group.label}</h3>
          <ul className="m-0 flex list-none flex-col divide-y divide-border-soft p-0">
            {group.items.map((item) => (
              <li key={item.id} className="flex items-center gap-3 py-2.5">
                <Avatar name={item.actor} src={item.actorSrc} size="sm" className="shrink-0" />
                <p className="m-0 min-w-0 flex-1 text-md text-fg">
                  <span className="font-medium">{item.actor}</span> {item.action}
                  {item.target && <> <span className="font-medium">{item.target}</span></>}
                </p>
                <time className="shrink-0 text-sm tabular-nums text-fg-subtle">{item.time}</time>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  );
}
