import {useEffect, useRef, useState} from 'react';
import type {InputHTMLAttributes} from 'react';
import {cn} from './cn';
import {inputBase, inputFocus} from './input-styles';
import {IconButton} from './icon-button';

export interface ExpandingSearchProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'size'> {
  /** Start collapsed to just the icon. */
  collapsed?: boolean;
  className?: string;
}

/** Header search — icon expands into a field, collapses when empty + blurred. */
export function ExpandingSearch({collapsed: initiallyCollapsed = true, className, ...rest}: ExpandingSearchProps) {
  const [open, setOpen] = useState(!initiallyCollapsed);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (open) inputRef.current?.focus();
  }, [open]);

  if (!open) {
    return (
      <IconButton aria-label="Open search" onClick={() => setOpen(true)} className={className}>
        <svg width="15" height="15" viewBox="0 0 15 15" fill="none" aria-hidden="true">
          <circle cx="6.5" cy="6.5" r="4.5" stroke="currentColor" strokeWidth="1.5" />
          <path d="M10 10l3.5 3.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      </IconButton>
    );
  }

  return (
    <span className={cn('relative inline-flex items-center', className)}>
      <svg
        width="14" height="14" viewBox="0 0 15 15" fill="none" aria-hidden="true"
        className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-fg-subtle">
        <circle cx="6.5" cy="6.5" r="4.5" stroke="currentColor" strokeWidth="1.5" />
        <path d="M10 10l3.5 3.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      </svg>
      <input
        ref={inputRef}
        type="search"
        role="searchbox"
        onBlur={(e) => {
          if (!e.target.value) setOpen(false);
        }}
        className={cn(
          inputBase,
          inputFocus,
          'h-9 w-52 pl-9 pr-3 text-sm transition-all',
        )}
        {...rest}
      />
    </span>
  );
}
