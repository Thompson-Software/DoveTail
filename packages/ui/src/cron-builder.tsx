import {useEffect, useState} from 'react';
import type {ReactNode} from 'react';
import {cn} from './cn';
import {inputBase, inputFocus} from './input-styles';
import {SegmentedControl} from './segmented-control';

export interface CronBuilderProps {
  /** Standard five-field cron — `m h dom mon dow`. */
  value?: string;
  defaultValue?: string;
  /** Fires with the cron expression and its parts. */
  onChange?: (cron: string) => void;
  label?: ReactNode;
  className?: string;
}

type Freq = 'hourly' | 'daily' | 'weekly' | 'monthly' | 'custom';

const DOW = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

interface Parts {
  minute: number;
  hour: number;
  dom: number;
  dow: number;
  freq: Freq;
  custom: string;
}

function toCron(p: Parts): string {
  switch (p.freq) {
    case 'hourly':
      return `${p.minute} * * * *`;
    case 'daily':
      return `${p.minute} ${p.hour} * * *`;
    case 'weekly':
      return `${p.minute} ${p.hour} * * ${p.dow}`;
    case 'monthly':
      return `${p.minute} ${p.hour} ${p.dom} * *`;
    case 'custom':
      return p.custom.trim() || '* * * * *';
  }
}

/* Best-effort parse of the exact shapes this builder emits — anything else
   falls through to custom mode, untouched. */
function parseCron(cron: string): Parts {
  const f = cron.trim().split(/\s+/);
  const base: Parts = {minute: 0, hour: 9, dom: 1, dow: 1, freq: 'custom', custom: cron};
  if (f.length !== 5) return base;
  const [m, h, dom, mon, dow] = f;
  const num = (s: string) => (/^\d+$/.test(s) ? parseInt(s, 10) : null);
  const mn = num(m);
  if (mn == null) return base;
  if (h === '*' && dom === '*' && mon === '*' && dow === '*') return {...base, minute: mn, freq: 'hourly'};
  const hr = num(h);
  if (hr != null && dom === '*' && mon === '*' && dow === '*') return {...base, minute: mn, hour: hr, freq: 'daily'};
  const d = num(dow);
  if (hr != null && dom === '*' && mon === '*' && d != null) return {...base, minute: mn, hour: hr, dow: d, freq: 'weekly'};
  const dm = num(dom);
  if (hr != null && dm != null && mon === '*' && dow === '*') return {...base, minute: mn, hour: hr, dom: dm, freq: 'monthly'};
  return base;
}

const ordinal = (n: number) => {
  const s = n % 10 === 1 && n !== 11 ? 'st' : n % 10 === 2 && n !== 12 ? 'nd' : n % 10 === 3 && n !== 13 ? 'rd' : 'th';
  return `${n}${s}`;
};

function plain(p: Parts): string {
  const time = `${String(p.hour).padStart(2, '0')}:${String(p.minute).padStart(2, '0')}`;
  switch (p.freq) {
    case 'hourly':
      return `Every hour at minute ${p.minute}`;
    case 'daily':
      return `Every day at ${time}`;
    case 'weekly':
      return `Every ${DOW[p.dow]}day at ${time}`;
    case 'monthly':
      return `On the ${ordinal(p.dom)} of every month at ${time}`;
    case 'custom':
      return 'Custom expression — edit the raw cron.';
  }
}

// Dense embedded fields compose the canonical chrome with their own sizing
// (sanctioned by input-styles), but native affordances must not leak through:
// spinners hidden exactly as NumberInput hides them.
const numInput = cn(
  inputBase,
  inputFocus,
  'w-16 px-2 py-1.5 text-center text-sm tabular-nums',
  '[appearance:textfield] [&::-webkit-inner-spin-button]:hidden [&::-webkit-outer-spin-button]:hidden',
);

// appearance-none + room for the chevron — same construction as Select.
const denseSelect = cn(
  inputBase,
  inputFocus,
  'appearance-none py-1.5 pl-2 pr-8 text-sm',
);

function SelectChevron() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="size-3.5">
      <path d="m4 6 4 4 4-4" />
    </svg>
  );
}

/** Visual cron editor — pick a frequency and its fields, read the plain-language
 *  summary, and hand the five-field cron to your scheduler. Custom mode passes
 *  expressions through uninterpreted. */
export function CronBuilder({value, defaultValue, onChange, label, className}: CronBuilderProps) {
  const [parts, setParts] = useState<Parts>(() => parseCron(value ?? defaultValue ?? '0 9 * * 1'));
  const cron = toCron(parts);

  useEffect(() => {
    if (value == null) return;
    const incoming = parseCron(value);
    if (toCron(incoming) !== cron) setParts(incoming);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [value]);

  const commit = (patch: Partial<Parts>) => {
    const next = {...parts, ...patch};
    setParts(next);
    onChange?.(toCron(next));
  };

  const freqOptions: {value: Freq; label: ReactNode}[] = [
    {value: 'hourly', label: 'Hourly'},
    {value: 'daily', label: 'Daily'},
    {value: 'weekly', label: 'Weekly'},
    {value: 'monthly', label: 'Monthly'},
    {value: 'custom', label: 'Custom'},
  ];

  return (
    <div className={cn('flex flex-col gap-3', className)}>
      {label && <span className="text-sm font-medium text-fg">{label}</span>}
      <SegmentedControl
        options={freqOptions}
        value={parts.freq}
        onChange={(f) => commit({freq: f as Freq})}
        aria-label="Frequency"
      />
      {parts.freq !== 'custom' && (
        <div className="flex flex-wrap items-center gap-2 text-sm text-fg">
          {parts.freq === 'hourly' && (
            <>
              <span className="text-fg-muted">at minute</span>
              <input
                type="number"
                min={0}
                max={59}
                aria-label="Minute"
                value={parts.minute}
                onChange={(e) => commit({minute: Math.min(59, Math.max(0, parseInt(e.target.value, 10) || 0))})}
                className={numInput}
              />
            </>
          )}
          {(parts.freq === 'daily' || parts.freq === 'weekly' || parts.freq === 'monthly') && (
            <>
              {parts.freq === 'weekly' && (
                <>
                  <span className="text-fg-muted">on</span>
                  <span className="relative inline-flex items-center">
                    <select
                      aria-label="Day of week"
                      value={parts.dow}
                      onChange={(e) => commit({dow: parseInt(e.target.value, 10)})}
                      className={denseSelect}>
                      {DOW.map((d, i) => (
                        <option key={d} value={i}>
                          {d}day
                        </option>
                      ))}
                    </select>
                    <span aria-hidden="true" className="pointer-events-none absolute inset-y-0 right-2 flex items-center text-fg-subtle">
                      <SelectChevron />
                    </span>
                  </span>
                </>
              )}
              {parts.freq === 'monthly' && (
                <>
                  <span className="text-fg-muted">on day</span>
                  <input
                    type="number"
                    min={1}
                    max={28}
                    aria-label="Day of month"
                    value={parts.dom}
                    onChange={(e) => commit({dom: Math.min(28, Math.max(1, parseInt(e.target.value, 10) || 1))})}
                    className={numInput}
                  />
                </>
              )}
              <span className="text-fg-muted">at</span>
              <input
                type="number"
                min={0}
                max={23}
                aria-label="Hour"
                value={parts.hour}
                onChange={(e) => commit({hour: Math.min(23, Math.max(0, parseInt(e.target.value, 10) || 0))})}
                className={numInput}
              />
              <span className="text-fg-muted">:</span>
              <input
                type="number"
                min={0}
                max={59}
                aria-label="Minute"
                value={parts.minute}
                onChange={(e) => commit({minute: Math.min(59, Math.max(0, parseInt(e.target.value, 10) || 0))})}
                className={numInput}
              />
            </>
          )}
        </div>
      )}
      {parts.freq === 'custom' && (
        <input
          value={parts.custom}
          onChange={(e) => commit({custom: e.target.value})}
          placeholder="m h dom mon dow"
          aria-label="Cron expression"
          className={cn(inputBase, inputFocus, 'w-full px-2.5 py-1.5 font-mono text-sm')}
        />
      )}
      <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 rounded-md bg-subtle px-3 py-2">
        <span className="text-sm text-fg">{plain(parts)}</span>
        <code className="font-mono text-xs tabular-nums text-fg-muted">{cron}</code>
      </div>
    </div>
  );
}
