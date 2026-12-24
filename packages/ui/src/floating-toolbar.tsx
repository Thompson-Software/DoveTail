import type {HTMLAttributes, ReactNode, Ref} from 'react';
import {cn} from './cn';

export interface FloatingToolbarProps extends HTMLAttributes<HTMLDivElement> {
  children: ReactNode;
  ref?: Ref<HTMLDivElement>;
}

/** Detached pill toolbar — for contextual text/object editing actions.
 *  Position with className (e.g. absolute bottom-4 left-1/2 -translate-x-1/2). */
export function FloatingToolbar({className, children, ref, ...rest}: FloatingToolbarProps) {
  return (
    <div
      ref={ref}
      role="toolbar"
      className={cn(
        'flex w-fit items-center gap-0.5 rounded-lg border border-border bg-surface p-1 shadow-lg',
        className,
      )}
      {...rest}>
      {children}
    </div>
  );
}
