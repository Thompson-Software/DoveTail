import type {ReactNode} from 'react';
import {cn} from './cn';
import {Avatar} from './avatar';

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
          <span
            aria-label={`${overflow} more`}
            className={cn(
              'flex shrink-0 items-center justify-center rounded-full bg-muted font-medium text-fg-muted ring-2 ring-bg',
              size === 'sm' && 'size-8 text-xs',
              size === 'md' && 'size-10 text-sm',
              size === 'lg' && 'size-14 text-md',
              size === 'xl' && 'size-20 text-lg',
            )}>
            +{overflow}
          </span>
        )}
      </span>
      {trailing && <span className="ml-2">{trailing}</span>}
    </span>
  );
}
