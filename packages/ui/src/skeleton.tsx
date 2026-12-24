import type {HTMLAttributes} from 'react';
import {cn} from './cn';

export interface SkeletonProps extends HTMLAttributes<HTMLDivElement> {
  /** Convenience shapes; arbitrary sizing still works via className. */
  variant?: 'text' | 'circular' | 'rectangular';
}

const variants: Record<NonNullable<SkeletonProps['variant']>, string> = {
  text: 'h-4 w-full rounded-sm',
  circular: 'size-10 rounded-full',
  rectangular: 'h-24 w-full rounded-md',
};

export function Skeleton({variant = 'text', className, ...rest}: SkeletonProps) {
  return (
    <div
      aria-hidden="true"
      className={cn(
        'animate-shimmer bg-[length:200%_100%] bg-[linear-gradient(90deg,var(--dt-muted),var(--dt-subtle)_50%,var(--dt-muted))] motion-reduce:animate-none',
        variants[variant],
        className,
      )}
      {...rest}
    />
  );
}
