import type {ReactNode} from 'react';
import {cn} from './cn';
import {Avatar} from './avatar';

export interface ProfileHeaderProps {
  name: string;
  handle?: string;
  bio?: ReactNode;
  avatarSrc?: string;
  /** Banner image/color area — rendered behind, 128px tall. */
  banner?: ReactNode;
  /** Stats — e.g. [{label: 'Posts', value: 128}]. */
  stats?: {label: string; value: ReactNode}[];
  /** Right-aligned actions — follow/edit buttons. */
  actions?: ReactNode;
  className?: string;
}

/** Social/profile top section — banner, overlapping avatar, stats. */
export function ProfileHeader({name, handle, bio, avatarSrc, banner, stats, actions, className}: ProfileHeaderProps) {
  return (
    <div className={cn('w-full max-w-2xl overflow-hidden rounded-xl border border-border bg-surface', className)}>
      <div className="h-28 bg-gradient-to-r from-accent-soft via-subtle to-accent-soft">
        {banner}
      </div>
      <div className="flex flex-col gap-3 p-5">
        <div className="-mt-14 flex items-end justify-between">
          <span className="rounded-full ring-4 ring-surface">
            <Avatar name={name} src={avatarSrc} size="lg" className="size-20 text-xl" />
          </span>
          {actions && <div className="flex items-center gap-2 pb-1">{actions}</div>}
        </div>
        <div className="flex flex-col gap-1">
          <h2 className="text-xl font-semibold text-fg">{name}</h2>
          {handle && <span className="text-sm text-fg-subtle">{handle}</span>}
          {bio && <p className="mt-1 text-sm text-fg-muted text-pretty">{bio}</p>}
        </div>
        {stats && (
          <div className="mt-1 flex items-center gap-5">
            {stats.map((stat) => (
              <span key={stat.label} className="text-sm">
                <span className="font-semibold tabular-nums text-fg">{stat.value}</span>{' '}
                <span className="text-fg-muted">{stat.label}</span>
              </span>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
