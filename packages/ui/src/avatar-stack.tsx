import type {ReactNode} from 'react';
import {cn} from './cn';
import {Avatar} from './avatar';
import {Popover} from './popover';

export interface AvatarStackProps {
  users: {name: string; src?: string}[];
  /** Max avatars before the +N overflow chip. */
  max?: number;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  /** Trailing content — e.g. an invite IconButton. */
  trailing?: ReactNode;
  className?: string;
}

/** Overlapping avatar cluster with +N overflow — presence, assignees. */
export function AvatarStack({users, max = 5, size = 'md', trailing, className}: AvatarStackProps) {
  const shown = users.slice(0, max);
  const overflow = users.length - shown.length;

  return (
    <span className={cn('inline-flex items-center', className)}>
      <span className="flex -space-x-2">
        {shown.map((user) => (
          <Avatar
            key={user.name}
            name={user.name}
            src={user.src}
            size={size}
            className="ring-2 ring-bg"
          />
        ))}
        {overflow > 0 && (
          <Popover
            align="center"
            trigger={
              <button
                type="button"
                aria-label={`${overflow} more — show everyone`}
                className={cn(
                  'flex shrink-0 cursor-pointer items-center justify-center rounded-full bg-muted font-medium text-fg-muted ring-2 ring-bg',
                  'transition-colors hover:bg-subtle hover:text-fg',
                  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-bg',
                  size === 'sm' && 'size-8 text-xs',
                  size === 'md' && 'size-10 text-sm',
                  size === 'lg' && 'size-14 text-md',
                  size === 'xl' && 'size-20 text-lg',
                )}>
                +{overflow}
              </button>
            }>
            <ul className="m-0 max-h-64 list-none overflow-y-auto p-0">
              {users.slice(max).map((user) => (
                <li key={user.name} className="m-0">
                  <span className="flex items-center gap-2.5 rounded-md px-2 py-1.5 text-md text-fg">
                    <Avatar name={user.name} src={user.src} size="sm" />
                    <span className="min-w-0 truncate">{user.name}</span>
                  </span>
                </li>
              ))}
            </ul>
          </Popover>
        )}
      </span>
      {trailing && <span className="ml-2">{trailing}</span>}
    </span>
  );
}
