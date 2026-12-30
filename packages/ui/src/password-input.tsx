import {useState} from 'react';
import type {InputHTMLAttributes, Ref} from 'react';
import {cn} from './cn';
import {inputBase, inputFocus, inputSizes} from './input-styles';

export interface PasswordInputProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'type' | 'size'> {
  size?: 'sm' | 'md' | 'lg';
  ref?: Ref<HTMLInputElement>;
}

const togglePad = {
  sm: 'pr-9',
  md: 'pr-10',
  lg: 'pr-11',
};

/** Password field with a show/hide eye toggle. */
export function PasswordInput({size = 'md', className, ref, ...rest}: PasswordInputProps) {
  const [show, setShow] = useState(false);

  return (
    <span className={cn('relative inline-flex w-full max-w-xs items-center', className)}>
      <input
        ref={ref}
        type={show ? 'text' : 'password'}
        autoComplete="current-password"
        className={cn(
          inputBase,
          inputFocus,
          'w-full',
          inputSizes[size],
          togglePad[size],
        )}
        {...rest}
      />
      <button
        type="button"
        tabIndex={-1}
        aria-label={show ? 'Hide password' : 'Show password'}
        aria-pressed={show}
        onClick={() => setShow(!show)}
        className="absolute right-2.5 top-1/2 flex -translate-y-1/2 cursor-pointer items-center justify-center rounded-sm p-1.5 text-fg-subtle transition-colors hover:text-fg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent">
        {show ? (
          <svg width="15" height="15" viewBox="0 0 16 16" fill="none" aria-hidden="true">
            <path d="M2 2l12 12M6.5 6.7a2 2 0 002.8 2.8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
            <path d="M4 4.5C2.8 5.5 1.8 6.7 1.5 8c.8 2.5 3.4 4.5 6.5 4.5 1 0 2-.2 2.8-.7M7 3.6c.3-.1.7-.1 1-.1 3.1 0 5.7 2 6.5 4.5-.3.9-.9 1.7-1.7 2.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
          </svg>
        ) : (
          <svg width="15" height="15" viewBox="0 0 16 16" fill="none" aria-hidden="true">
            <path d="M1.5 8c.8-2.5 3.4-4.5 6.5-4.5s5.7 2 6.5 4.5c-.8 2.5-3.4 4.5-6.5 4.5S2.3 10.5 1.5 8z" stroke="currentColor" strokeWidth="1.5" />
            <circle cx="8" cy="8" r="2" stroke="currentColor" strokeWidth="1.5" />
          </svg>
        )}
      </button>
    </span>
  );
}
