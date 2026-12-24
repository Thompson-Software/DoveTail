import type {InputHTMLAttributes, ReactNode, Ref} from 'react';
import {cn} from './cn';

export interface SearchInputProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'type' | 'size'> {
  size?: 'sm' | 'md' | 'lg';
  /** Called when the user clears via the × button. */
  onClear?: () => void;
  ref?: Ref<HTMLInputElement>;
}

const sizes = {
  sm: 'h-8 pl-8 pr-8 text-sm',
  md: 'h-10 pl-9 pr-9 text-md',
  lg: 'h-12 pl-10 pr-10 text-lg',
};

/** Search field — leading magnifier, × clear button when there's a value. */
export function SearchInput({size = 'md', onClear, className, value, defaultValue, onChange, ref, ...rest}: SearchInputProps) {
  const hasValue = (value ?? defaultValue) != null && String(value ?? defaultValue).length > 0;

  return (
    <span className={cn('relative inline-flex w-full max-w-xs items-center', className)}>
      <svg
        width="15" height="15" viewBox="0 0 15 15" fill="none" aria-hidden="true"
        className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-fg-subtle">
        <circle cx="6.5" cy="6.5" r="4.5" stroke="currentColor" strokeWidth="1.5" />
        <path d="M10 10l3.5 3.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      </svg>
      <input
        ref={ref}
        type="search"
        role="searchbox"
        value={value}
        defaultValue={defaultValue}
        onChange={onChange}
        className={cn(
          'w-full rounded-md border border-border bg-surface text-fg outline-none transition-colors',
          'placeholder:text-fg-subtle focus-visible:ring-2 focus-visible:ring-accent',
          'disabled:cursor-not-allowed disabled:opacity-60',
          '[&::-webkit-search-cancel-button]:hidden',
          sizes[size],
        )}
        {...rest}
      />
      {hasValue && (
        <button
          type="button"
          aria-label="Clear search"
          onClick={() => onClear?.()}
          className="absolute right-2.5 top-1/2 flex -translate-y-1/2 cursor-pointer items-center justify-center rounded-sm p-1.5 text-fg-subtle transition-colors hover:text-fg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent">
          <svg width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden="true">
            <path d="M1 1l10 10M11 1L1 11" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
          </svg>
        </button>
      )}
    </span>
  );
}
