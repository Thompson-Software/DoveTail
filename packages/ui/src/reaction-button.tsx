import {useState} from 'react';
import {cn} from './cn';

export interface ReactionButtonProps {
  /** Emoji or icon. */
  children: React.ReactNode;
  count?: number;
  /** Controlled pressed state. */
  active?: boolean;
  onToggle?: (active: boolean) => void;
  'aria-label'?: string;
  className?: string;
}

/** Slack-style reaction chip — count increments when active. */
export function ReactionButton({children, count = 0, active, onToggle, 'aria-label': ariaLabel, className}: ReactionButtonProps) {
  const [internal, setInternal] = useState(false);
  const isActive = active ?? internal;

  return (
    <button
      type="button"
      aria-label={ariaLabel ?? 'Reaction'}
      aria-pressed={isActive}
      onClick={() => {
        const next = !isActive;
        setInternal(next);
        onToggle?.(next);
      }}
      className={cn(
        'inline-flex h-7 cursor-pointer items-center gap-1.5 rounded-full border px-2.5 text-sm transition-colors motion-reduce:transition-none',
        'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent',
        isActive
          ? 'border-accent bg-accent-soft text-accent-text'
          : 'border-border bg-surface text-fg-muted hover:bg-subtle',
        className,
      )}>
      <span aria-hidden="true">{children}</span>
      <span className="text-xs font-medium tabular-nums">{count + (isActive ? 1 : 0)}</span>
    </button>
  );
}
