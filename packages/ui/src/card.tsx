import type {HTMLAttributes} from 'react';
import {cn} from './cn';

export interface CardProps extends HTMLAttributes<HTMLDivElement> {}

/** Surface container — border + radius + subtle shadow, padding on the 4px scale. */
export function Card({className, children, ...rest}: CardProps) {
  return (
    <div
      className={cn('rounded-lg border border-border bg-surface p-6 shadow-xs', className)}
      {...rest}>
      {children}
    </div>
  );
}
