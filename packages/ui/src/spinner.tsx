import type {HTMLAttributes} from 'react';
import {cn} from './cn';

export interface SpinnerProps extends HTMLAttributes<HTMLSpanElement> {
  size?: 'sm' | 'md' | 'lg';
  /** Accessible label; omit when the spinner is decorative. */
  label?: string;
}

const sizes: Record<NonNullable<SpinnerProps['size']>, string> = {
  sm: 'size-3 border-[1.5px]',
  md: 'size-4 border-2',
  lg: 'size-6 border-2',
};

export function Spinner({size = 'md', label, className, ...rest}: SpinnerProps) {
  return (
    <span
      role={label ? 'status' : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
      className={cn(
        'inline-block animate-spin rounded-full border-current border-t-transparent',
        'motion-reduce:animate-none',
        sizes[size],
        className,
      )}
      {...rest}
    />
  );
}
