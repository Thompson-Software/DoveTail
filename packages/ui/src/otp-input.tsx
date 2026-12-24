import {useRef, useState} from 'react';
import type {ClipboardEvent, KeyboardEvent} from 'react';
import {cn} from './cn';

export interface OtpInputProps {
  length?: number;
  value?: string;
  defaultValue?: string;
  onChange?: (value: string) => void;
  /** Fires when all digits are filled. */
  onComplete?: (value: string) => void;
  disabled?: boolean;
  'aria-label'?: string;
  className?: string;
}

/** One-time-code field — one box per digit, auto-advance, paste fills all. */
export function OtpInput({
  length = 6,
  value,
  defaultValue = '',
  onChange,
  onComplete,
  disabled,
  'aria-label': ariaLabel = 'One-time code',
  className,
}: OtpInputProps) {
  const [internal, setInternal] = useState(defaultValue);
  const refs = useRef<(HTMLInputElement | null)[]>([]);
  const current = (value ?? internal).padEnd(length, ' ');

  const set = (v: string) => {
    const clean = v.replace(/\D/g, '').slice(0, length);
    setInternal(clean);
    onChange?.(clean);
    if (clean.length === length) onComplete?.(clean);
  };

  const setDigit = (i: number, digit: string) => {
    const arr = current.split('');
    arr[i] = digit.replace(/\D/g, '').slice(-1) || ' ';
    set(arr.join(''));
    if (digit && i < length - 1) refs.current[i + 1]?.focus();
  };

  const onKeyDown = (i: number) => (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Backspace' && current[i] === ' ' && i > 0) {
      refs.current[i - 1]?.focus();
    }
  };

  const onPaste = (e: ClipboardEvent<HTMLInputElement>) => {
    e.preventDefault();
    const text = e.clipboardData.getData('text');
    set(text);
    const next = Math.min(text.replace(/\D/g, '').length, length - 1);
    refs.current[next]?.focus();
  };

  return (
    <div role="group" aria-label={ariaLabel} className={cn('flex items-center gap-2', className)}>
      {Array.from({length}, (_, i) => (
        <input
          key={i}
          ref={(el) => { refs.current[i] = el; }}
          type="text"
          inputMode="numeric"
          autoComplete={i === 0 ? 'one-time-code' : 'off'}
          aria-label={`Digit ${i + 1}`}
          disabled={disabled}
          maxLength={1}
          value={current[i].trim()}
          onChange={(e) => setDigit(i, e.target.value)}
          onKeyDown={onKeyDown(i)}
          onPaste={onPaste}
          className={cn(
            'size-11 rounded-md border border-border bg-surface text-center text-lg font-semibold tabular-nums text-fg outline-none transition-colors',
            'focus-visible:ring-2 focus-visible:ring-accent disabled:cursor-not-allowed disabled:opacity-60',
          )}
        />
      ))}
    </div>
  );
}
