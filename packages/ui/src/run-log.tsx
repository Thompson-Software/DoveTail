import {useEffect, useMemo, useRef, useState} from 'react';
import type {ReactNode} from 'react';
import {cn} from './cn';
import {SearchInput} from './search-input';

export type LogLevel = 'debug' | 'info' | 'warn' | 'error';

export interface LogEntry {
  id: string;
  /** Timestamp or relative time, e.g. "14:02:11". */
  time?: ReactNode;
  level: LogLevel;
  message: ReactNode;
}

export interface RunLogProps {
  entries: LogEntry[];
  /** Console title. */
  title?: ReactNode;
  /** Follow the tail as entries arrive — pauses automatically when the
   *  user scrolls up, resumes at the bottom. */
  followTail?: boolean;
  /** Max height of the scroll area in px. */
  maxHeight?: number;
  onFollowChange?: (following: boolean) => void;
  emptyText?: ReactNode;
  className?: string;
}

const levelOrder: LogLevel[] = ['debug', 'info', 'warn', 'error'];

const levelStyles: Record<LogLevel, string> = {
  debug: 'text-fg-subtle',
  info: 'text-info-text',
  warn: 'text-warning-text',
  error: 'text-danger-text',
};

const NEAR_BOTTOM = 48;

/** Streaming log console — level filters with counts, search, and a
 *  follow-the-tail that pauses when the user scrolls up. Rendered state only:
 *  the app feeds `entries`; nothing fetches or appends on its own. */
export function RunLog({
  entries,
  title,
  followTail = true,
  maxHeight = 320,
  onFollowChange,
  emptyText = 'No log entries',
  className,
}: RunLogProps) {
  const [disabledLevels, setDisabledLevels] = useState<Set<LogLevel>>(new Set());
  const [query, setQuery] = useState('');
  const [atBottom, setAtBottom] = useState(true);
  const scrollRef = useRef<HTMLDivElement>(null);

  const counts = useMemo(() => {
    const c: Record<LogLevel, number> = {debug: 0, info: 0, warn: 0, error: 0};
    for (const e of entries) c[e.level] += 1;
    return c;
  }, [entries]);

  const visible = useMemo(() => {
    const q = query.trim().toLowerCase();
    return entries.filter((e) => {
      if (disabledLevels.has(e.level)) return false;
      if (!q) return true;
      return typeof e.message === 'string' && e.message.toLowerCase().includes(q);
    });
  }, [entries, disabledLevels, query]);

  const following = followTail && atBottom;

  useEffect(() => {
    const el = scrollRef.current;
    if (el && following) el.scrollTop = el.scrollHeight;
  }, [entries.length, visible.length, following]);

  const onScroll = () => {
    const el = scrollRef.current;
    if (!el) return;
    const near = el.scrollHeight - el.scrollTop - el.clientHeight < NEAR_BOTTOM;
    setAtBottom(near);
    onFollowChange?.(near);
  };

  const toggleLevel = (level: LogLevel) => {
    setDisabledLevels((prev) => {
      const next = new Set(prev);
      if (next.has(level)) next.delete(level);
      else next.add(level);
      return next;
    });
  };

  return (
    <div className={cn('overflow-hidden rounded-lg border border-border bg-surface', className)}>
      <div className="flex flex-wrap items-center gap-2 border-b border-border-soft px-3 py-2">
        {title && <span className="mr-auto text-sm font-medium text-fg">{title}</span>}
        <div className="flex items-center gap-1" role="group" aria-label="Filter by level">
          {levelOrder.map((level) => {
            const off = disabledLevels.has(level);
            return (
              <button
                key={level}
                type="button"
                onClick={() => toggleLevel(level)}
                aria-pressed={!off}
                className={cn(
                  'inline-flex items-center gap-1.5 rounded-full border px-2 py-0.5 text-xs font-medium transition',
                  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent',
                  off
                    ? 'border-border text-fg-subtle opacity-60'
                    : cn('border-transparent bg-subtle', levelStyles[level]),
                )}>
                {level}
                <span className="tabular-nums text-fg-subtle">{counts[level]}</span>
              </button>
            );
          })}
        </div>
        <SearchInput
          size="sm"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Filter logs"
          aria-label="Filter logs"
          className="w-40"
        />
        {followTail && (
          <span
            className={cn(
              'ml-auto inline-flex items-center gap-1.5 text-xs',
              following ? 'text-success-text' : 'text-fg-subtle',
            )}>
            <span className={cn('size-1.5 rounded-full', following ? 'bg-success animate-pulse motion-reduce:animate-none' : 'bg-fg-subtle')} />
            {following ? 'Following' : 'Paused'}
          </span>
        )}
      </div>
      <div
        ref={scrollRef}
        onScroll={onScroll}
        className="overflow-y-auto overscroll-contain px-3 py-2 font-mono text-xs leading-relaxed"
        style={{maxHeight}}>
        {visible.length === 0 ? (
          <div className="py-8 text-center font-sans text-sm text-fg-muted">{emptyText}</div>
        ) : (
          <ol className="flex flex-col gap-1">
            {visible.map((entry) => (
              <li key={entry.id} className="flex items-baseline gap-3">
                {entry.time != null && <span className="w-14 shrink-0 select-none text-right text-fg-subtle">{entry.time}</span>}
                <span className={cn('w-11 shrink-0 font-medium uppercase', levelStyles[entry.level])}>{entry.level}</span>
                <span className="min-w-0 flex-1 whitespace-pre-wrap break-words text-fg">{entry.message}</span>
              </li>
            ))}
          </ol>
        )}
      </div>
    </div>
  );
}
