import {useEffect, useRef, useState} from 'react';
import {cn} from './cn';
import {MonthCalendar} from './month-calendar';

export {MonthCalendar} from './month-calendar';
export type {MonthCalendarProps, CalendarEvent} from './month-calendar';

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
