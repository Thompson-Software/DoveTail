import {useEffect, useRef, useState} from 'react';
import {cn} from './cn';
import {Button} from './button';

const DAYS = ['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'];
const MONTHS = ['January','February','March','April','May','June','July','August','September','October','November','December'];

function sameDay(a: Date, b: Date) {
  return a.getFullYear() === b.getFullYear() && a.getMonth() === b.getMonth() && a.getDate() === b.getDate();
}

export interface MonthCalendarProps {
  value?: Date;
  onSelect?: (date: Date) => void;
  /** Month initially shown — defaults to value's month or today. */
  month?: Date;
  className?: string;
}

/** Month grid — shared by DatePicker, usable standalone. */
export function MonthCalendar({value, onSelect, month, className}: MonthCalendarProps) {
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

  return (
    <div className={cn('w-64 select-none', className)}>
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
      <div className="grid grid-cols-7 gap-0.5 text-center">
        {DAYS.map((d) => (
          <span key={d} className="py-1 text-xs font-medium text-fg-subtle">{d}</span>
        ))}
        {cells.map((date, i) => {
          if (date == null) return <span key={`e${i}`} />;
          const selected = value != null && sameDay(date, value);
          const isToday = sameDay(date, today);
          return (
            <button
              key={date.getTime()}
              type="button"
              aria-label={date.toDateString()}
              aria-pressed={selected}
              onClick={() => onSelect?.(date)}
              className={cn(
                'flex h-8 w-full cursor-pointer items-center justify-center rounded-md text-sm transition-colors motion-reduce:transition-none',
                'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent',
                selected
                  ? 'bg-accent-strong font-semibold text-accent-strong-fg'
                  : isToday
                    ? 'font-semibold text-accent-text hover:bg-subtle'
                    : 'text-fg hover:bg-subtle',
              )}>
              {date.getDate()}
            </button>
          );
        })}
      </div>
    </div>
  );
}

export interface DatePickerProps {
  value?: Date;
  defaultValue?: Date;
  onChange?: (date: Date) => void;
  placeholder?: string;
  /** Format for the trigger — defaults to toLocaleDateString(). */
  format?: (date: Date) => string;
  disabled?: boolean;
  'aria-label'?: string;
  className?: string;
}

/** Date input — trigger button opens a month calendar popover. */
export function DatePicker({
  value,
  defaultValue,
  onChange,
  placeholder = 'Pick a date',
  format = (d) => d.toLocaleDateString(undefined, {month: 'short', day: 'numeric', year: 'numeric'}),
  disabled,
  'aria-label': ariaLabel = 'Date',
  className,
}: DatePickerProps) {
  const [internal, setInternal] = useState<Date | undefined>(defaultValue);
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const current = value ?? internal;

  useEffect(() => {
    if (!open) return;
    const onDoc = (e: MouseEvent) => {
      if (!rootRef.current?.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    document.addEventListener('mousedown', onDoc);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('mousedown', onDoc);
      document.removeEventListener('keydown', onKey);
    };
  }, [open]);

  return (
    <div ref={rootRef} className={cn('relative inline-block', className)}>
      <button
        type="button"
        aria-label={ariaLabel}
        aria-expanded={open}
        disabled={disabled}
        onClick={() => setOpen(!open)}
        className={cn(
          'flex h-10 min-w-44 cursor-pointer items-center gap-2 rounded-md border border-border bg-surface px-3 text-md transition-colors',
          'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent',
          'disabled:cursor-not-allowed disabled:opacity-60',
          current ? 'text-fg' : 'text-fg-subtle',
        )}>
        <svg width="15" height="15" viewBox="0 0 15 15" fill="none" aria-hidden="true" className="shrink-0 text-fg-subtle">
          <rect x="1.5" y="2.5" width="12" height="11" rx="1.5" stroke="currentColor" strokeWidth="1.25" />
          <path d="M1.5 6h12M5 1v3M10 1v3" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round" />
        </svg>
        {current ? format(current) : placeholder}
      </button>
      {open && (
        <div className="absolute left-0 top-full z-dropdown mt-1.5 rounded-lg border border-border bg-surface p-3 shadow-overlay">
          <MonthCalendar
            value={current}
            onSelect={(date) => {
              setInternal(date);
              onChange?.(date);
              setOpen(false);
            }}
          />
        </div>
      )}
    </div>
  );
}
