import type {ReactNode} from 'react';
import {cn} from './cn';

export interface ComparisonColumn {
  id: string;
  label: ReactNode;
  /** Highlights this column (recommended plan, current product). */
  highlighted?: boolean;
}

export interface ComparisonTableProps {
  columns: ComparisonColumn[];
  /** rows[featureIndex][columnIndex] — boolean renders check/dash. */
  rows: {label: ReactNode; values: (ReactNode | boolean)[]}[];
  caption?: ReactNode;
  className?: string;
}

function CellValue({value}: {value: ReactNode | boolean}) {
  if (value === true) {
    return (
      <svg width="15" height="15" viewBox="0 0 15 15" fill="none" aria-label="Included" role="img" className="mx-auto text-success-text">
        <path d="M2.5 8l3.5 3.5 6.5-8" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    );
  }
  if (value === false) {
    return <span aria-label="Not included" role="img" className="mx-auto block h-0.5 w-3 rounded-full bg-border" />;
  }
  return <>{value}</>;
}

/** Feature matrix — plans, products, competitors. */
export function ComparisonTable({columns, rows, caption, className}: ComparisonTableProps) {
  return (
    <div className={cn('overflow-x-auto rounded-xl border border-border bg-surface', className)}>
      <table className="w-full min-w-lg border-collapse text-sm">
        {caption && <caption className="p-3 text-left text-sm text-fg-muted">{caption}</caption>}
        <thead>
          <tr className="border-b border-border">
            <th scope="col" className="p-3 text-left font-medium text-fg-muted">
              <span className="sr-only">Feature</span>
            </th>
            {columns.map((col) => (
              <th
                key={col.id}
                scope="col"
                className={cn(
                  'p-3 text-center font-semibold',
                  col.highlighted ? 'bg-accent-soft/50 text-accent-text' : 'text-fg',
                )}>
                {col.label}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, i) => (
            <tr key={i} className="border-b border-border-soft last:border-b-0">
              <th scope="row" className="p-3 text-left font-medium text-fg">{row.label}</th>
              {row.values.map((value, j) => (
                <td
                  key={j}
                  className={cn(
                    'p-3 text-center text-fg-muted',
                    columns[j]?.highlighted && 'bg-accent-soft/50',
                  )}>
                  <CellValue value={value} />
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
