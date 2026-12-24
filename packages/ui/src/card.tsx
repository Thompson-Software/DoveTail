import type {HTMLAttributes} from 'react';
import {cn} from './cn';

export interface CardProps extends HTMLAttributes<HTMLDivElement> {}

/** Surface container — border + radius on the surface step; flat at rest (shadows mean floating). */
export function Card({className, children, ...rest}: CardProps) {
  return (
    <div
      className={cn('rounded-lg border border-border bg-surface p-6', className)}
      {...rest}>
      {children}
    </div>
  );
}
