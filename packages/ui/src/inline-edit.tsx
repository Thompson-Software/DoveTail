import {useEffect, useRef, useState} from 'react';
import type {ReactNode} from 'react';
import {cn} from './cn';
import {inputBase, inputFocus} from './input-styles';

export interface InlineEditProps {
  value?: string;
  defaultValue?: string;
  onSubmit?: (value: string) => void;
  /** Render the read-mode text — defaults to a span. */
  renderValue?: (value: string) => ReactNode;
  placeholder?: string;
  'aria-label'?: string;
  className?: string;
}

/** Click-to-edit text — Enter commits, Escape reverts, blur commits. */
export function InlineEdit({
  value,
  defaultValue = '',
  onSubmit,
  renderValue,
  placeholder = 'Click to edit',
  'aria-label': ariaLabel = 'Edit value',
  className,
}: InlineEditProps) {
  const [internal, setInternal] = useState(defaultValue);
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);
  const current = value ?? internal;

  useEffect(() => {
    if (editing) inputRef.current?.select();
  }, [editing]);

  const commit = () => {
    setInternal(draft);
    onSubmit?.(draft);
    setEditing(false);
  };

  if (editing) {
    return (
      <input
        ref={inputRef}
        type="text"
        aria-label={ariaLabel}
        value={draft}
        onChange={(e) => setDraft(e.target.value)}
        onBlur={commit}
        onKeyDown={(e) => {
          if (e.key === 'Enter') commit();
          if (e.key === 'Escape') setEditing(false);
        }}
        className={cn(
          inputBase,
          inputFocus,
          'h-8 w-full max-w-xs px-2 text-md',
          className,
        )}
      />
    );
  }

  return (
    <button
      type="button"
      onClick={() => { setDraft(current); setEditing(true); }}
      className={cn(
        'inline-flex min-h-8 cursor-text items-center gap-1.5 rounded-md px-2 text-left text-md transition-colors hover:bg-subtle',
        'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent',
        current ? 'text-fg' : 'text-fg-subtle',
        className,
      )}>
      {current ? (renderValue ? renderValue(current) : current) : placeholder}
      <svg width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden="true" className="shrink-0 text-fg-subtle">
        <path d="M8.5 1.5l2 2L4 10H2v-2l6.5-6.5z" stroke="currentColor" strokeWidth="1.25" strokeLinejoin="round" />
      </svg>
    </button>
  );
}
