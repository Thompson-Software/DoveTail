import type {HTMLAttributes, TdHTMLAttributes, ThHTMLAttributes} from 'react';
import {cn} from './cn';

/** Scrollable table frame — pair with Table/THead/TBody/TR/TH/TD. */
export function Table({className, children, ...rest}: HTMLAttributes<HTMLDivElement>) {
  return (
    <div className={cn('w-full overflow-x-auto rounded-lg border border-border', className)} {...rest}>
      <table className="table w-full border-collapse text-md">{children}</table>
    </div>
  );
}

export function THead({className, children, ...rest}: HTMLAttributes<HTMLTableSectionElement>) {
  return (
    <thead className={cn('bg-subtle', className)} {...rest}>
      {children}
    </thead>
  );
}

export function TBody({className, children, ...rest}: HTMLAttributes<HTMLTableSectionElement>) {
  return (
    <tbody className={cn('divide-y divide-border-soft', className)} {...rest}>
      {children}
    </tbody>
  );
}

export function TR({className, children, ...rest}: HTMLAttributes<HTMLTableRowElement>) {
  return (
    <tr className={cn('transition-colors hover:bg-subtle', className)} {...rest}>
      {children}
    </tr>
  );
}

export function TH({className, children, ...rest}: ThHTMLAttributes<HTMLTableCellElement>) {
  return (
    <th
      scope="col"
      className={cn(
        'px-4 py-2.5 text-left text-sm font-medium whitespace-nowrap text-fg-muted',
        className,
      )}
      {...rest}>
      {children}
    </th>
  );
}

export function TD({className, children, ...rest}: TdHTMLAttributes<HTMLTableCellElement>) {
  return (
    <td className={cn('px-4 py-3 align-middle text-fg', className)} {...rest}>
      {children}
    </td>
  );
}

