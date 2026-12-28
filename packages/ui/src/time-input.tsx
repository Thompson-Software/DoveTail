import {useRef, useState} from 'react';
import type {ReactNode} from 'react';
import {cn} from './cn';

export interface TimeInputProps {
  /** "HH:mm" — pass both halves or omit for uncontrolled. */
  value?: string;
  defaultValue?: string;
  onChange?: (value: string) => void;
  /** Field label above the control. */
  label?: ReactNode;
  disabled?: boolean;
  'aria-label'?: string;
  className?: string;
}

function clamp(v: string, max: number): string {
  const n = parseInt(v, 10);
  if (isNaN(n)) return '';
  return String(Math.min(max, Math.max(0, n))).padStart(2, '0');
}

const seg = cn(
  'w-12 rounded-md border border-border bg-surface py-1.5 text-center text-md tabular-nums text-fg transition-colors',
  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent',
  'disabled:cursor-not-allowed disabled:opacity-60',
);

/** Segmented hh:mm entry — digits auto-advance, Backspace steps back,
 *  ranges clamp on blur. 24-hour clock. */
export function TimeInput({value, defaultValue, onChange, label, disabled, 'aria-label': ariaLabel = 'Time', className}: TimeInputProps) {
  const [internal, setInternal] = useState(defaultValue ?? '');
  const current = value ?? internal;
  const [hh = '', mm = ''] = current.split(':');
  const hhRef = useRef<HTMLInputElement>(null);
  const mmRef = useRef<HTMLInputElement>(null);

  const commit = (next: string) => {
    setInternal(next);
    onChange?.(next);
  };

  const setHh = (raw: string) => {
    const d = raw.replace(/\D/g, '').slice(0, 2);
    commit(`${d}:${mm}`);
    if (d.length === 2) {
      if (parseInt(d, 10) > 23) {
        commit(`23:${mm}`);
      }
      mmRef.current?.focus();
      mmRef.current?.select();
    }
  };

  const setMm = (raw: string) => {
    const d = raw.replace(/\D/g, '').slice(0, 2);
    commit(`${hh}:${d}`);
    if (d.length === 2 && parseInt(d, 10) > 59) {
      commit(`${hh}:59`);
    }
  };

  const blurHh = () => hh && commit(`${clamp(hh, 23)}:${mm}`);
  const blurMm = () => mm && commit(`${hh}:${clamp(mm, 59)}`);

  return (
    <div className={cn('flex flex-col gap-1.5', className)}>
      {label && <span className="text-sm font-medium text-fg">{label}</span>}
      <div className="flex items-center gap-1.5" role="group" aria-label={ariaLabel}>
        <input
          ref={hhRef}
          inputMode="numeric"
          placeholder="hh"
          aria-label={`${ariaLabel} hours`}
          value={hh}
          disabled={disabled}
          onChange={(e) => setHh(e.target.value)}
          onBlur={blurHh}
          className={seg}
        />
        <span className="select-none font-semibold text-fg-subtle">:</span>
        <input
          ref={mmRef}
          inputMode="numeric"
          placeholder="mm"
          aria-label={`${ariaLabel} minutes`}
          value={mm}
          disabled={disabled}
          onChange={(e) => setMm(e.target.value)}
          onBlur={blurMm}
          onKeyDown={(e) => {
            if (e.key === 'Backspace' && mm === '') hhRef.current?.focus();
          }}
          className={seg}
        />
      </div>
    </div>
  );
}
