import {useMemo} from 'react';
import type {ReactNode} from 'react';
import {cn} from './cn';
import {Combobox} from './combobox';

export interface TimeZonePickerProps {
  /** IANA zone, e.g. "Europe/Lisbon". */
  value?: string;
  defaultValue?: string;
  onChange?: (tz: string) => void;
  placeholder?: string;
  /** Restrict the list, e.g. regions your product operates in. */
  only?: string[];
  disabled?: boolean;
  'aria-label'?: string;
  className?: string;
}

/* Zone list comes from the runtime — IANA data is already correct there,
 * so nothing needs baking in. Narrow environments fall back to a common set. */
const FALLBACK_ZONES = [
  'UTC', 'America/New_York', 'America/Chicago', 'America/Denver', 'America/Los_Angeles',
  'America/Toronto', 'America/Mexico_City', 'America/Sao_Paulo', 'Europe/London', 'Europe/Paris',
  'Europe/Berlin', 'Europe/Madrid', 'Europe/Lisbon', 'Europe/Moscow', 'Africa/Cairo',
  'Africa/Lagos', 'Asia/Dubai', 'Asia/Karachi', 'Asia/Kolkata', 'Asia/Bangkok',
  'Asia/Shanghai', 'Asia/Tokyo', 'Asia/Seoul', 'Australia/Sydney', 'Pacific/Auckland',
];

function zones(): string[] {
  try {
    return (Intl as {supportedValuesOf?: (k: 'timeZone') => string[]}).supportedValuesOf?.('timeZone') ?? FALLBACK_ZONES;
  } catch {
    return FALLBACK_ZONES;
  }
}

/** UTC offset in minutes for a zone — parse the runtime's own formatter. */
function offsetMinutes(tz: string): number {
  try {
    const parts = new Intl.DateTimeFormat('en', {timeZone: tz, timeZoneName: 'longOffset'}).formatToParts();
    const name = parts.find((p) => p.type === 'timeZoneName')?.value ?? '';
    const m = /GMT([+-])(\d{2}):(\d{2})/.exec(name);
    if (!m) return 0;
    return (m[1] === '-' ? -1 : 1) * (parseInt(m[2], 10) * 60 + parseInt(m[3], 10));
  } catch {
    return 0;
  }
}

function offsetLabel(mins: number): string {
  const sign = mins >= 0 ? '+' : '−';
  const abs = Math.abs(mins);
  const h = Math.floor(abs / 60);
  const m = abs % 60;
  return `UTC${sign}${h}${m ? `:${String(m).padStart(2, '0')}` : ''}`;
}

function currentTime(tz: string): string {
  try {
    return new Intl.DateTimeFormat('en', {timeZone: tz, hour: '2-digit', minute: '2-digit', hour12: false}).format(new Date());
  } catch {
    return '';
  }
}

function city(tz: string): string {
  const parts = tz.split('/');
  return (parts[parts.length - 1] ?? tz).replace(/_/g, ' ');
}

/** Timezone combobox — UTC offsets and live current-time hints, zone list
 *  from the runtime's own IANA data. */
export function TimeZonePicker({
  value,
  defaultValue,
  onChange,
  placeholder = 'Time zone…',
  only,
  disabled,
  'aria-label': ariaLabel = 'Time zone',
  className,
}: TimeZonePickerProps) {
  const options = useMemo(() => {
    const pool = only ?? zones();
    return pool.map((tz) => {
      const mins = offsetMinutes(tz);
      const time = currentTime(tz);
      return {
        value: tz,
        text: city(tz),
        keywords: `${tz} ${city(tz)} ${offsetLabel(mins)}`,
        label: (
          <span className="flex min-w-0 flex-1 items-baseline justify-between gap-2">
            <span className="truncate">{city(tz)}</span>
            <span className="shrink-0 text-xs tabular-nums text-fg-subtle">
              {offsetLabel(mins)}{time ? ` · ${time}` : ''}
            </span>
          </span>
        ),
      };
    });
  }, [only]);

  return (
    <Combobox
      options={options}
      value={value}
      defaultValue={defaultValue}
      onChange={onChange}
      placeholder={placeholder}
      emptyMessage="No matching zone."
      disabled={disabled}
      aria-label={ariaLabel}
      className={cn(className)}
    />
  );
}
