import {useEffect, useRef, useState} from 'react';
import type {KeyboardEvent, ReactNode} from 'react';
import {cn} from './cn';

export interface PromptAttachment {
  id: string;
  name: string;
}

export interface PromptInputProps {
  value?: string;
  defaultValue?: string;
  onChange?: (value: string) => void;
  /** Enter (without shift) submits — the value, not the event. */
  onSubmit?: (value: string) => void;
  /** Stop button handler — shown instead of send while `streaming`. */
  onStop?: () => void;
  /** A response is being generated: send becomes stop. */
  streaming?: boolean;
  attachments?: PromptAttachment[];
  onRemoveAttachment?: (id: string) => void;
  /** Leading footer slot — attach buttons, model/mode pickers. */
  actions?: ReactNode;
  placeholder?: string;
  disabled?: boolean;
  /** Heights the textarea grows between, in rows. */
  maxRows?: number;
  'aria-label'?: string;
  className?: string;
}

/** AI chat composer — growing multiline input with attachment chips, a footer
 *  action row, and a send button that becomes a stop button while streaming.
 *  Enter submits, Shift+Enter adds a newline. */
export function PromptInput({
  value,
  defaultValue = '',
  onChange,
  onSubmit,
  onStop,
  streaming = false,
  attachments,
  onRemoveAttachment,
  actions,
  placeholder = 'Ask anything…',
  disabled = false,
  maxRows = 8,
  'aria-label': ariaLabel,
  className,
}: PromptInputProps) {
  const [internal, setInternal] = useState(defaultValue);
  const text = value ?? internal;
  const ref = useRef<HTMLTextAreaElement>(null);

  const setText = (next: string) => {
    setInternal(next);
    onChange?.(next);
  };

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    el.style.height = 'auto';
    const line = parseFloat(getComputedStyle(el).lineHeight) || 20;
    el.style.height = `${Math.min(el.scrollHeight, line * maxRows + 20)}px`;
  }, [text, maxRows]);

  const canSend = text.trim().length > 0 && !disabled && !streaming;

  const submit = () => {
    if (!canSend) return;
    onSubmit?.(text.trim());
    if (value === undefined) setInternal('');
  };

  const onKeyDown = (e: KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      submit();
    }
  };

  return (
    <div
      className={cn(
        'flex w-full flex-col gap-2 rounded-xl border border-border bg-surface px-3.5 py-3',
        'focus-within:ring-2 focus-within:ring-accent transition-shadow',
        disabled && 'opacity-60',
        className,
      )}>
      {attachments && attachments.length > 0 && (
        <div className="flex flex-wrap gap-1.5">
          {attachments.map((file) => (
            <span
              key={file.id}
              className="inline-flex items-center gap-1.5 rounded-md bg-subtle py-1 pl-2 pr-1 text-xs text-fg">
              <svg width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden="true" className="text-fg-subtle">
                <path
                  d="M10.1 5.6L6.4 9.3a2.5 2.5 0 01-3.5-3.5l4.2-4.3a1.67 1.67 0 012.4 2.4L5.3 8.1a.83.83 0 01-1.2-1.2l3.6-3.5"
                  stroke="currentColor"
                  strokeWidth="1.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              <span className="max-w-40 truncate">{file.name}</span>
              {onRemoveAttachment && (
                <button
                  type="button"
                  aria-label={`Remove ${file.name}`}
                  disabled={disabled}
                  onClick={() => onRemoveAttachment(file.id)}
                  className="flex min-h-5 min-w-5 cursor-pointer items-center justify-center rounded-sm text-fg-subtle transition-colors hover:text-fg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent">
                  <svg width="9" height="9" viewBox="0 0 10 10" fill="none" aria-hidden="true">
                    <path d="M1 1l8 8M9 1L1 9" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                  </svg>
                </button>
              )}
            </span>
          ))}
        </div>
      )}
      <textarea
        ref={ref}
        rows={1}
        aria-label={ariaLabel ?? placeholder}
        disabled={disabled}
        value={text}
        onChange={(e) => setText(e.target.value)}
        onKeyDown={onKeyDown}
        placeholder={placeholder}
        className="w-full resize-none bg-transparent text-md text-fg outline-none placeholder:text-fg-subtle disabled:cursor-not-allowed"
      />
      <div className="flex items-center justify-between gap-2">
        <div className="flex min-w-0 items-center gap-1">{actions}</div>
        {streaming ? (
          <button
            type="button"
            aria-label="Stop generating"
            onClick={onStop}
            className={cn(
              'flex size-8 shrink-0 cursor-pointer items-center justify-center rounded-full bg-inverse text-inverse-fg',
              'transition hover:opacity-85 active:opacity-75 motion-reduce:transition-none',
              'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent',
            )}>
            <svg width="10" height="10" viewBox="0 0 10 10" fill="currentColor" aria-hidden="true">
              <rect x="1" y="1" width="8" height="8" rx="1.5" />
            </svg>
          </button>
        ) : (
          <button
            type="button"
            aria-label="Send message"
            disabled={!canSend}
            onClick={submit}
            className={cn(
              'flex size-8 shrink-0 cursor-pointer items-center justify-center rounded-full bg-accent-strong text-accent-strong-fg',
              'transition hover:bg-[color-mix(in_srgb,var(--dt-accent),black_12%)] active:bg-[color-mix(in_srgb,var(--dt-accent),black_22%)] motion-reduce:transition-none',
              'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent',
              'disabled:cursor-not-allowed disabled:opacity-40',
            )}>
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
              <path d="M7 11V3M3.5 6.5L7 3l3.5 3.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
        )}
      </div>
    </div>
  );
}
