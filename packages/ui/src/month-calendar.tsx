import {useState} from 'react';
import type {ReactNode} from 'react';
import {cn} from './cn';
import {Button} from './button';

const DAYS = ['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'];
const MONTHS = ['January','February','March','April','May','June','July','August','September','October','November','December'];

function sameDay(a: Date, b: Date) {
  return a.getFullYear() === b.getFullYear() && a.getMonth() === b.getMonth() && a.getDate() === b.getDate();
}

function dayKey(d: Date): string {
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}

export interface CalendarEvent {
  /** Day the event belongs to. */
  date: Date;
  label: ReactNode;
  tone?: 'accent' | 'success' | 'warning' | 'danger' | 'info' | 'neutral';
}

export interface MonthCalendarProps {
  value?: Date;
  onSelect?: (date: Date) => void;
  /** Month initially shown — defaults to value's month or today. */
  month?: Date;
  /** Events — dots in compact cells, chips in full cells. */
  events?: CalendarEvent[];
  /** compact: picker-sized day cells. full: calendar-surface cells with event chips. */
  variant?: 'compact' | 'full';
  /** Chip overflow per cell before "+N more" — full variant, default 2. */
  maxChips?: number;
  className?: string;
}

// Base tone tokens — bg-success/warning/info-strong do not exist (the -strong
// suffix is only the accent/danger filled-surface pair) and generate no CSS.
const toneDot: Record<NonNullable<CalendarEvent['tone']>, string> = {
  accent: 'bg-accent',
  success: 'bg-success',
  warning: 'bg-warning',
  danger: 'bg-danger',
  info: 'bg-info',
  neutral: 'bg-fg-subtle',
};

const toneChip: Record<NonNullable<CalendarEvent['tone']>, string> = {
  accent: 'bg-accent-soft text-accent-text',
  success: 'bg-success-soft text-success-text',
  warning: 'bg-warning-soft text-warning-text',
  danger: 'bg-danger-soft text-danger-text',
  info: 'bg-info-soft text-info-text',
  neutral: 'bg-muted text-fg-muted',
};

/** Month grid — compact picker cells or a full calendar surface with event
 *  chips. Shared by DatePicker, usable standalone. */
export function MonthCalendar({
  value,
  onSelect,
  month,
  events = [],
  variant = 'compact',
  maxChips = 2,
  className,
}: MonthCalendarProps) {
  const [viewMonth, setViewMonth] = useState(() => {
    const d = month ?? value ?? new Date();
    return new Date(d.getFullYear(), d.getMonth(), 1);
  });

  const year = viewMonth.getFullYear();
  const mon = viewMonth.getMonth();
  const firstDow = new Date(year, mon, 1).getDay();
  const daysInMonth = new Date(year, mon + 1, 0).getDate();
  const today = new Date();

  const cells: (Date | null)[] = [
    ...Array.from({length: firstDow}, () => null),
    ...Array.from({length: daysInMonth}, (_, i) => new Date(year, mon, i + 1)),
  ];

  const eventsByDay = new Map<string, CalendarEvent[]>();
  for (const ev of events) {
    const key = dayKey(ev.date);
    const list = eventsByDay.get(key) ?? [];
    list.push(ev);
    eventsByDay.set(key, list);
  }

  const nav = (
    <div className="mb-2 flex items-center justify-between">
      <Button
        variant="ghost" size="sm" aria-label="Previous month" className="h-8 w-8 px-0"
        onClick={() => setViewMonth(new Date(year, mon - 1, 1))}>
        <svg width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden="true"><path d="M7.5 2.5L4 6l3.5 3.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></svg>
      </Button>
      <span className="text-sm font-semibold text-fg">{MONTHS[mon]} {year}</span>
      <Button
        variant="ghost" size="sm" aria-label="Next month" className="h-8 w-8 px-0"
        onClick={() => setViewMonth(new Date(year, mon + 1, 1))}>
        <svg width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden="true"><path d="M4.5 2.5L8 6l-3.5 3.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></svg>
      </Button>
    </div>
  );

  if (variant === 'full') {
    return (
      <div className={cn('w-full select-none', className)}>
        {nav}
        <div className="grid grid-cols-7 gap-px overflow-hidden rounded-lg border border-border bg-border-soft">
          {DAYS.map((d) => (
            <span key={d} className="bg-surface py-1.5 text-center text-xs font-medium text-fg-subtle">{d}</span>
          ))}
          {cells.map((date, i) => {
            if (date == null) return <span key={`e${i}`} className="min-h-20 bg-surface" />;
            const selected = value != null && sameDay(date, value);
            const isToday = sameDay(date, today);
            const dayEvents = eventsByDay.get(dayKey(date)) ?? [];
            return (
              <button
                key={date.getTime()}
                type="button"
                aria-label={`${date.toDateString()}${dayEvents.length ? ` — ${dayEvents.length} events` : ''}`}
                aria-pressed={selected}
                onClick={() => onSelect?.(date)}
                className={cn(
                  'flex min-h-20 cursor-pointer flex-col items-stretch gap-0.5 bg-surface p-1 text-left transition-colors motion-reduce:transition-none',
                  'focus-visible:z-10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-accent',
                  selected ? 'bg-accent-soft' : 'hover:bg-subtle',
                )}>
                <span
                  className={cn(
                    'flex size-6 items-center justify-center rounded-full text-xs',
                    selected
                      ? 'bg-accent-strong font-semibold text-accent-strong-fg'
                      : isToday
                        ? 'font-semibold text-accent-text'
                        : 'text-fg-muted',
                  )}>
                  {date.getDate()}
                </span>
                {dayEvents.slice(0, maxChips).map((ev, j) => (
                  <span
                    key={j}
                    className={cn('block truncate rounded px-1 py-0.5 text-xs', toneChip[ev.tone ?? 'accent'])}>
                    {ev.label}
                  </span>
                ))}
                {dayEvents.length > maxChips && (
                  <span className="px-1 text-xs text-fg-subtle">+{dayEvents.length - maxChips} more</span>
                )}
              </button>
            );
          })}
        </div>
      </div>
    );
  }

  return (
    <div className={cn('w-64 select-none', className)}>
      {nav}
      <div className="grid grid-cols-7 gap-0.5 text-center">
        {DAYS.map((d) => (
          <span key={d} className="py-1 text-xs font-medium text-fg-subtle">{d}</span>
        ))}
        {cells.map((date, i) => {
          if (date == null) return <span key={`e${i}`} />;
          const selected = value != null && sameDay(date, value);
          const isToday = sameDay(date, today);
          const dayEvents = eventsByDay.get(dayKey(date)) ?? [];
          return (
            <button
              key={date.getTime()}
              type="button"
              aria-label={`${date.toDateString()}${dayEvents.length ? ` — ${dayEvents.length} events` : ''}`}
              aria-pressed={selected}
              onClick={() => onSelect?.(date)}
              className={cn(
                'flex h-8 w-full cursor-pointer flex-col items-center justify-center rounded-md text-sm transition-colors motion-reduce:transition-none',
                'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent',
                selected
                  ? 'bg-accent-strong font-semibold text-accent-strong-fg'
                  : isToday
                    ? 'font-semibold text-accent-text hover:bg-subtle'
                    : 'text-fg hover:bg-subtle',
              )}>
              <span className="leading-none">{date.getDate()}</span>
              {dayEvents.length > 0 && (
                <span className="mt-0.5 flex h-1 items-center gap-0.5">
                  {dayEvents.slice(0, 3).map((ev, j) => (
                    <span key={j} aria-hidden="true" className={cn('size-1 rounded-full', selected ? 'bg-accent-strong-fg' : toneDot[ev.tone ?? 'accent'])} />
                  ))}
                </span>
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}
