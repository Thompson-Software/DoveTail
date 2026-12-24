import type {ReactNode} from 'react';
import {cn} from './cn';
import {StatusIcon} from './status-icon';

export interface TestResult {
  id: string;
  name: ReactNode;
  status: 'success' | 'danger' | 'pending' | 'neutral';
  duration?: string;
  /** Failure detail shown under the name. */
  detail?: ReactNode;
}

export interface TestResultsProps {
  results: TestResult[];
  /** Summary line — computed from results if omitted. */
  summary?: ReactNode;
  className?: string;
}

/** Test run output — pass/fail rows with durations and a summary header. */
export function TestResults({results, summary, className}: TestResultsProps) {
  const passed = results.filter((r) => r.status === 'success').length;
  const failed = results.filter((r) => r.status === 'danger').length;
  const allPassed = failed === 0;

  return (
    <div className={cn('flex w-full max-w-lg flex-col overflow-hidden rounded-xl border border-border bg-surface', className)}>
      <div className={cn(
        'flex items-center gap-2 border-b px-4 py-2.5 text-sm font-medium',
        allPassed ? 'border-border-soft bg-success-soft text-success-text' : 'border-border-soft bg-danger-soft text-danger-text',
      )}>
        <StatusIcon status={allPassed ? 'success' : 'danger'} label={allPassed ? 'Passing' : 'Failing'} size={14} />
        {summary ?? `${passed} passed${failed ? `, ${failed} failed` : ''}`}
      </div>
      <ul className="flex list-none flex-col divide-y divide-border-soft p-0">
        {results.map((result) => (
          <li key={result.id} className="flex items-center gap-2.5 px-4 py-2">
            <StatusIcon
              status={result.status}
              label={result.status === 'success' ? 'Passed' : result.status === 'danger' ? 'Failed' : 'Pending'}
              size={14}
            />
            <span className="min-w-0 flex-1">
              <span className="block truncate text-sm text-fg">{result.name}</span>
              {result.detail && <span className="block text-xs text-danger-text">{result.detail}</span>}
            </span>
            {result.duration && <span className="shrink-0 text-xs tabular-nums text-fg-subtle">{result.duration}</span>}
          </li>
        ))}
      </ul>
    </div>
  );
}
