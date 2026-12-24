import type {ReactNode} from 'react';
import {cn} from './cn';
import {Avatar} from './avatar';

export interface LeaderboardEntry {
  id: string;
  name: string;
  avatarSrc?: string;
  score: ReactNode;
  /** Optional secondary stat. */
  detail?: ReactNode;
}

export interface LeaderboardProps {
  entries: LeaderboardEntry[];
  /** Highlights this entry id (the current user). */
  highlightId?: string;
  /** Max rows shown. */
  max?: number;
  className?: string;
}

/** Ranked list — top 3 get medal-toned rank chips. */
export function Leaderboard({entries, highlightId, max = 10, className}: LeaderboardProps) {
  const shown = entries.slice(0, max);
  const rankClass = (rank: number) =>
    rank === 1 ? 'bg-warning-soft text-warning-text'
    : rank === 2 ? 'bg-muted text-fg-muted'
    : rank === 3 ? 'bg-accent-soft text-accent-text'
    : 'text-fg-subtle';

  return (
    <ol className={cn('flex w-full max-w-md list-none flex-col divide-y divide-border-soft rounded-xl border border-border bg-surface p-0', className)}>
      {shown.map((entry, i) => {
        const rank = i + 1;
        const highlight = entry.id === highlightId;
        return (
          <li
            key={entry.id}
            className={cn('flex items-center gap-3 px-4 py-2.5', highlight && 'bg-accent-soft/40')}>
            <span
              aria-label={`Rank ${rank}`}
              className={cn('flex size-7 shrink-0 items-center justify-center rounded-full text-xs font-bold tabular-nums', rankClass(rank))}>
              {rank}
            </span>
            <Avatar name={entry.name} src={entry.avatarSrc} size="sm" />
            <span className="min-w-0 flex-1 truncate text-sm font-medium text-fg">
              {entry.name}
              {highlight && <span className="ml-1.5 text-xs text-accent-text">(you)</span>}
            </span>
            {entry.detail && <span className="text-xs text-fg-subtle">{entry.detail}</span>}
            <span className="text-sm font-semibold tabular-nums text-fg">{entry.score}</span>
          </li>
        );
      })}
    </ol>
  );
}
