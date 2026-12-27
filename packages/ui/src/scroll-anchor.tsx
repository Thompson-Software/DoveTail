import {cn} from './cn';

export interface ScrollAnchorProps {
  /** Whether the pill shows — the app knows the scroll position, the
   *  component renders what it is told. */
  visible?: boolean;
  onClick?: () => void;
  /** Messages arrived since the user scrolled up — shown as a badge. */
  unread?: number;
  className?: string;
}

/** Floating jump-to-latest pill for chat threads — appears when the user
 *  has scrolled up, with an optional unread count. Position it with
 *  className (usually absolute bottom-center over the thread). */
export function ScrollAnchor({visible = true, onClick, unread, className}: ScrollAnchorProps) {
  if (!visible) return null;
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={unread ? `Jump to latest — ${unread} new message${unread === 1 ? '' : 's'}` : 'Jump to latest'}
      className={cn(
        'flex cursor-pointer items-center gap-1.5 rounded-full bg-surface px-3 py-1.5 shadow-overlay',
        'text-sm text-fg-muted transition hover:text-fg motion-reduce:transition-none',
        'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent',
        className,
      )}>
      <svg width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden="true">
        <path d="M6 2v8M2.5 6.5L6 10l3.5-3.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
      {unread ? (
        <span className="flex h-4 min-w-4 items-center justify-center rounded-full bg-accent-strong px-1 text-xs font-semibold leading-none tabular-nums text-accent-strong-fg">
          {unread > 99 ? '99+' : unread}
        </span>
      ) : (
        <span>Latest</span>
      )}
    </button>
  );
}
