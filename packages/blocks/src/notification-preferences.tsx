import type {ReactNode} from 'react';
import {Switch, cn} from '@dovetail/ui';

export interface NotificationChannel {
  id: string;
  label: ReactNode;
}

export interface NotificationTopic {
  id: string;
  label: ReactNode;
  description?: ReactNode;
}

export interface NotificationPreferencesProps {
  channels: NotificationChannel[];
  topics: NotificationTopic[];
  /** Map of topicId → enabled channel ids. */
  value: Record<string, string[]>;
  onChange?: (topicId: string, channelId: string, enabled: boolean) => void;
  className?: string;
}

/** Channel × topic notification matrix — rows are topics, columns are
 *  channels, cells are switches. Controlled: `value` plus `onChange`. */
export function NotificationPreferences({channels, topics, value, onChange, className}: NotificationPreferencesProps) {
  return (
    <div className={cn('overflow-x-auto rounded-xl border border-border bg-surface', className)}>
      <table className="table w-full border-collapse text-md">
        <thead>
          <tr className="border-b border-border">
            <th scope="col" className="px-4 py-3 text-left text-sm font-medium text-fg-muted">
              Notify me about
            </th>
            {channels.map((channel) => (
              <th key={channel.id} scope="col" className="w-20 px-3 py-3 text-center text-sm font-medium text-fg-muted">
                {channel.label}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {topics.map((topic) => (
            <tr key={topic.id} className="border-b border-border-soft last:border-b-0">
              <th scope="row" className="px-4 py-3 text-left">
                <span className="flex flex-col gap-0.5">
                  <span className="font-medium text-fg">{topic.label}</span>
                  {topic.description && (
                    <span className="text-sm font-normal text-fg-muted">{topic.description}</span>
                  )}
                </span>
              </th>
              {channels.map((channel) => {
                const enabled = value[topic.id]?.includes(channel.id) ?? false;
                return (
                  <td key={channel.id} className="px-3 py-3 text-center">
                    <Switch
                      aria-label={`${channel.label} notifications for ${topic.label}`}
                      checked={enabled}
                      onChange={(e) => onChange?.(topic.id, channel.id, e.target.checked)}
                    />
                  </td>
                );
              })}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
