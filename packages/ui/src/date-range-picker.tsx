import {useEffect, useRef, useState} from 'react';
import type {ReactNode} from 'react';
import {cn} from './cn';
import {Button} from './button';

export interface DateRange {
  start: Date;
  end: Date;
}

export interface RangePreset {
  label: string;
  /** Compute the range now — evaluated on click. */
  range: () => DateRange;
}

export interface DateRangePickerProps {
  value?: DateRange | null;
  defaultValue?: DateRange | null;
  onChange?: (range: DateRange) => void;
  presets?: RangePreset[];
  placeholder?: string;
  format?: (date: Date) => string;
  disabled?: boolean;
  'aria-label'?: string;
  className?: string;
}

const DAYS = ['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'];
const MONTHS = ['January','February','March','April','May','June','July','August','September','October','November','December'];

function sameDay(a: Date, b: Date) {
  return a.getFullYear() === b.getFullYear() && a.getMonth() === b.getMonth() && a.getDate() === b.getDate();
}

function inSpan(date: Date, start: Date, end: Date): boolean {
  const t = new Date(date.getFullYear(), date.getMonth(), date.getDate()).getTime();
  const s = new Date(start.getFullYear(), start.getMonth(), start.getDate()).getTime();
  const e = new Date(end.getFullYear(), end.getMonth(), end.getDate()).getTime();
  return t > Math.min(s, e) && t < Math.max(s, e);
}

function defaultPresets(): RangePreset[] {
  const today = () => new Date();
  const daysAgo = (n: number) => {
    const d = new Date();
    d.setDate(d.getDate() - n);
    return d;
  };
  return [
    {label: 'Today', range: () => ({start: today(), end: today()})},
    {label: 'Last 7 days', range: () => ({start: daysAgo(6), end: today()})},
    {label: 'Last 30 days', range: () => ({start: daysAgo(29), end: today()})},
    {
      label: 'This month',
      range: () => {
        const d = today();
        return {start: new Date(d.getFullYear(), d.getMonth(), 1), end: d};
      },
    },
    {
      label: 'Last month',
      range: () => {
        const d = today();
        const first = new Date(d.getFullYear(), d.getMonth() - 1, 1);
        return {start: first, end: new Date(d.getFullYear(), d.getMonth(), 0)};
      },
    },
  ];
}

function RangeMonth({
  year,
  month,
  start,
  end,
  pending,
  onPick,
}: {
  year: number;
  month: number;
  start?: Date;
  end?: Date;
  pending?: Date;
  onPick: (d: Date) => void;
}) {
  const firstDow = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const today = new Date();
  const cells: (Date | null)[] = [
    ...Array.from({length: firstDow}, () => null),
    ...Array.from({length: daysInMonth}, (_, i) => new Date(year, month, i + 1)),
  ];
  const spanEnd = end ?? (start && pending ? pending : undefined);

  return (
    <div className="w-60">
      <div className="mb-1.5 text-center text-sm font-semibold text-fg">
        {MONTHS[month]} {year}
      </div>
      <div className="grid grid-cols-7 gap-0.5 text-center">
        {DAYS.map((d) => (
          <span key={d} className="py-1 text-xs font-medium text-fg-subtle">
            {d}
          </span>
        ))}
        {cells.map((date, i) => {
          if (date == null) return <span key={`e${i}`} />;
          const isStart = start != null && sameDay(date, start);
          const isEnd = end != null && sameDay(date, end);
          const endpoint = isStart || isEnd;
          const spanning = start != null && spanEnd != null && inSpan(date, start, spanEnd);
          const isToday = sameDay(date, today);
          return (
            <button
              key={date.getTime()}
              type="button"
              aria-label={date.toDateString()}
              aria-pressed={endpoint}
              onClick={() => onPick(date)}
              className={cn(
                'flex h-8 w-full cursor-pointer items-center justify-center text-sm transition-colors motion-reduce:transition-none',
                'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent',
                endpoint
                  ? 'rounded-md bg-accent-strong font-semibold text-accent-strong-fg'
                  : spanning
                    ? 'bg-accent-soft text-accent-text'
                    : cn('rounded-md', isToday ? 'font-semibold text-accent-text hover:bg-subtle' : 'text-fg hover:bg-subtle'),
              )}>
              {date.getDate()}
            </button>
          );
        })}
      </div>
    </div>
  );
}

/** Two-month date-range input — first click pins the start, second completes
 *  the span; presets cover the common windows. */
export function DateRangePicker({
  value,
  defaultValue,
  onChange,
  presets = defaultPresets(),
  placeholder = 'Pick a range',
  format = (d) => d.toLocaleDateString(undefined, {month: 'short', day: 'numeric'}),
  disabled,
  'aria-label': ariaLabel = 'Date range',
  className,
}: DateRangePickerProps) {
  const [internal, setInternal] = useState<DateRange | null>(defaultValue ?? null);
  const [pendingStart, setPendingStart] = useState<Date | null>(null);
  const [hover, setHover] = useState<Date | null>(null);
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const current = value ?? internal;

  const [viewMonth, setViewMonth] = useState(() => {
    const d = current?.start ?? new Date();
    return new Date(d.getFullYear(), d.getMonth(), 1);
  });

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

  const pick = (date: Date) => {
    if (!pendingStart) {
      setPendingStart(date);
      return;
    }
    const [a, b] = pendingStart <= date ? [pendingStart, date] : [date, pendingStart];
    const range = {start: a, end: b};
    setInternal(range);
    onChange?.(range);
    setPendingStart(null);
    setOpen(false);
  };

  const commitPreset = (preset: RangePreset) => {
    const range = preset.range();
    setInternal(range);
    onChange?.(range);
    setPendingStart(null);
    setOpen(false);
  };

  const y = viewMonth.getFullYear();
  const m = viewMonth.getMonth();
  const next = new Date(y, m + 1, 1);

  const triggerText = pendingStart
    ? `${format(pendingStart)} – …`
    : current
      ? `${format(current.start)} – ${format(current.end)}`
      : placeholder;

  return (
    <div ref={rootRef} className={cn('relative inline-block', className)}>
      <button
        type="button"
        aria-label={ariaLabel}
        aria-expanded={open}
        disabled={disabled}
        onClick={() => {
          setOpen(!open);
          if (!open) setPendingStart(null);
        }}
        className={cn(
          'flex h-10 min-w-56 cursor-pointer items-center gap-2 rounded-md border border-border bg-surface px-3 text-md transition-colors',
          'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent',
          'disabled:cursor-not-allowed disabled:opacity-60',
          current || pendingStart ? 'text-fg' : 'text-fg-subtle',
        )}>
        <svg width="15" height="15" viewBox="0 0 15 15" fill="none" aria-hidden="true" className="shrink-0 text-fg-subtle">
          <rect x="1.5" y="2.5" width="12" height="11" rx="1.5" stroke="currentColor" strokeWidth="1.25" />
          <path d="M1.5 6h12M5 1v3M10 1v3" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round" />
        </svg>
        <span className="truncate">{triggerText}</span>
      </button>
      {open && (
        <div
          className="absolute left-0 top-full z-dropdown mt-1.5 flex rounded-lg border border-border bg-surface shadow-overlay"
          onMouseLeave={() => setHover(null)}>
          {presets.length > 0 && (
            <div className="flex w-32 flex-col gap-0.5 border-r border-border-soft p-2">
              {presets.map((p, i) => (
                <button
                  key={i}
                  type="button"
                  onClick={() => commitPreset(p)}
                  className="cursor-pointer rounded-md px-2 py-1.5 text-left text-sm text-fg transition-colors hover:bg-subtle focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent">
                  {p.label}
                </button>
              ))}
            </div>
          )}
          <div className="flex items-start gap-2 p-3">
            <div className="flex items-start">
              <Button variant="ghost" size="sm" aria-label="Previous month" className="h-8 w-8 px-0" onClick={() => setViewMonth(new Date(y, m - 1, 1))}>
                <svg width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden="true"><path d="M7.5 2.5L4 6l3.5 3.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></svg>
              </Button>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row" onMouseMove={(e) => {
              if (!pendingStart) return;
              const el = (e.target as HTMLElement).closest('button');
              if (el?.getAttribute('aria-label')) {
                const d = new Date(el.getAttribute('aria-label') as string);
                if (!isNaN(d.getTime())) setHover(d);
              }
            }}>
              <RangeMonth year={y} month={m} start={pendingStart ?? current?.start} end={pendingStart ? (hover ?? undefined) : current?.end} onPick={pick} />
              <RangeMonth year={next.getFullYear()} month={next.getMonth()} start={pendingStart ?? current?.start} end={pendingStart ? (hover ?? undefined) : current?.end} onPick={pick} />
            </div>
            <div className="flex items-start">
              <Button variant="ghost" size="sm" aria-label="Next month" className="h-8 w-8 px-0" onClick={() => setViewMonth(new Date(y, m + 1, 1))}>
                <svg width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden="true"><path d="M4.5 2.5L8 6l-3.5 3.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></svg>
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
