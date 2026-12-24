import {cn} from './cn';

export interface DateChipProps {
  date: Date;
  /** relative = "in 3 days"/"2h ago", absolute = "Jan 5", both = "Jan 5 (in 3 days)". */
  format?: 'relative' | 'absolute' | 'both';
  /** Highlights overdue dates in danger. */
  highlightOverdue?: boolean;
  className?: string;
}

function relative(date: Date): string {
  const diff = date.getTime() - Date.now();
  const abs = Math.abs(diff);
  const rtf = new Intl.RelativeTimeFormat(undefined, {numeric: 'auto'});
  if (abs < 60_000) return 'now';
  if (abs < 3_600_000) return rtf.format(Math.round(diff / 60_000), 'minute');
  if (abs < 86_400_000) return rtf.format(Math.round(diff / 3_600_000), 'hour');
  if (abs < 7 * 86_400_000) return rtf.format(Math.round(diff / 86_400_000), 'day');
  return date.toLocaleDateString(undefined, {month: 'short', day: 'numeric'});
}

/** Compact due-date pill — relative time with overdue highlighting. */
export function DateChip({date, format = 'relative', highlightOverdue = true, className}: DateChipProps) {
  const overdue = highlightOverdue && date.getTime() < Date.now();
  const abs = date.toLocaleDateString(undefined, {month: 'short', day: 'numeric'});
  const rel = relative(date);
  const text = format === 'absolute' ? abs : format === 'relative' ? rel : `${abs} · ${rel}`;

  return (
    <time
      dateTime={date.toISOString()}
      title={date.toLocaleString()}
      className={cn(
        'inline-flex w-fit items-center gap-1 rounded-full border px-2 py-0.5 text-xs font-medium',
        overdue
          ? 'border-danger/30 bg-danger-soft text-danger-text'
          : 'border-border bg-surface text-fg-muted',
        className,
      )}>
      <svg width="11" height="11" viewBox="0 0 12 12" fill="none" aria-hidden="true">
        <circle cx="6" cy="6" r="4.5" stroke="currentColor" strokeWidth="1.25" />
        <path d="M6 3.5V6l1.5 1.5" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round" />
      </svg>
      {text}
    </time>
  );
}
