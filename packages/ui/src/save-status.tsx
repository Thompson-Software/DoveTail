import {useEffect, useRef, useState} from 'react';
import type {ReactNode} from 'react';
import {cn} from './cn';
import {Spinner} from './spinner';

export type SaveState = 'saved' | 'saving' | 'unsaved' | 'error';

export interface SaveStatusProps {
  /** Editor state — the app advances it. */
  state?: SaveState;
  /** Seconds since epoch or ms — rendered as a relative time. */
  savedAt?: Date | number;
  /** Override the per-state copy. */
  labels?: Partial<Record<SaveState, ReactNode>>;
  /** Extra action slot (e.g. a Retry button on error). */
  action?: ReactNode;
  className?: string;
}

function relativeTime(when: Date | number): string {
  const t = when instanceof Date ? when.getTime() : when;
  const s = Math.max(0, Math.floor((Date.now() - t) / 1000));
  if (s < 5) return 'just now';
  if (s < 60) return `${s}s ago`;
  const m = Math.floor(s / 60);
  if (m < 60) return `${m}m ago`;
  const h = Math.floor(m / 60);
  if (h < 24) return `${h}h ago`;
  return new Date(t).toLocaleDateString();
}

function CheckIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="size-3.5">
      <path d="m3.5 8.5 3 3 6-7" />
    </svg>
  );
}

/** Saving/saved-at indicator for editor-style screens — the quiet promise
 *  that work is safe. States arrive as props; nothing writes on its own. */
export function SaveStatus({state = 'saved', savedAt, labels, action, className}: SaveStatusProps) {
  const [, force] = useState(0);
  // re-render relative timestamps once a minute
  const last = useRef(0);
  useEffect(() => {
    if (savedAt == null) return;
    const t = setInterval(() => {
      if (Date.now() - last.current > 55000) {
        last.current = Date.now();
        force((n) => n + 1);
      }
    }, 10000);
    return () => clearInterval(t);
  }, [savedAt]);

  const when = savedAt != null ? relativeTime(savedAt) : null;

  const content: Record<SaveState, {icon: ReactNode; text: ReactNode; tone: string}> = {
    saved: {icon: <CheckIcon />, text: labels?.saved ?? (when ? `Saved ${when}` : 'Saved'), tone: 'text-success-text'},
    saving: {icon: <Spinner size="sm" label="Saving" />, text: labels?.saving ?? 'Saving…', tone: 'text-fg-muted'},
    unsaved: {icon: <span aria-hidden="true" className="size-1.5 rounded-full bg-warning" />, text: labels?.unsaved ?? 'Unsaved changes', tone: 'text-warning-text'},
    error: {icon: <span aria-hidden="true" className="font-bold leading-none">!</span>, text: labels?.error ?? 'Could not save', tone: 'text-danger-text'},
  };

  const c = content[state];
  return (
    <div role="status" className={cn('inline-flex items-center gap-2 text-sm', c.tone, className)}>
      <span className="flex size-4 items-center justify-center">{c.icon}</span>
      <span>{c.text}</span>
      {action && <span className="text-fg-muted">{action}</span>}
    </div>
  );
}
