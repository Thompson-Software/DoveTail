import type {ReactNode} from 'react';
import {cn} from './cn';
import {Spinner} from './spinner';

export type PlanStepStatus = 'pending' | 'active' | 'done' | 'skipped';

export interface PlanStep {
  id: string;
  label: ReactNode;
  status?: PlanStepStatus;
  /** Small supporting line under the label. */
  description?: ReactNode;
}

export interface PlanStepsProps {
  steps: PlanStep[];
  /** Optional heading above the list. */
  title?: ReactNode;
  className?: string;
}

function StepGlyph({status, index}: {status: PlanStepStatus; index: number}) {
  const base = 'flex size-6 shrink-0 items-center justify-center rounded-full border';
  if (status === 'done') {
    return (
      <span className={cn(base, 'border-success/40 bg-success-soft text-success-text')}>
        <svg aria-hidden="true" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="size-3.5">
          <path d="m3.5 8.5 3 3 6-7" />
        </svg>
      </span>
    );
  }
  if (status === 'active') {
    return (
      <span className={cn(base, 'border-accent/40 bg-accent-soft text-accent-text')}>
        <Spinner size="sm" label="In progress" />
      </span>
    );
  }
  if (status === 'skipped') {
    return (
      <span className={cn(base, 'border-border bg-subtle text-fg-subtle')}>
        <svg aria-hidden="true" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" className="size-3">
          <path d="M4 8h8" />
        </svg>
      </span>
    );
  }
  return (
    <span className={cn(base, 'border-border bg-surface text-xs font-medium tabular-nums text-fg-subtle')}>
      {index + 1}
    </span>
  );
}

/** Numbered intended steps for an agent run — pending/active/done/skipped,
 *  with a connecting rail. States arrive as props; nothing self-advances. */
export function PlanSteps({steps, title, className}: PlanStepsProps) {
  return (
    <div className={className}>
      {title && <div className="mb-3 text-sm font-medium text-fg">{title}</div>}
      <ol className="flex flex-col">
        {steps.map((step, i) => {
          const status = step.status ?? 'pending';
          const last = i === steps.length - 1;
          return (
            <li key={step.id} className="relative flex gap-3">
              <div className="flex flex-col items-center">
                <StepGlyph status={status} index={i} />
                {!last && <span aria-hidden="true" className="mt-1 w-px flex-1 bg-border" />}
              </div>
              <div className={cn('min-w-0 flex-1', last ? 'pb-0' : 'pb-4')}>
                <div
                  className={cn(
                    'text-sm',
                    status === 'done' && 'text-fg-muted line-through decoration-fg-subtle/60',
                    status === 'skipped' && 'text-fg-subtle line-through',
                    status === 'active' && 'font-medium text-fg',
                    status === 'pending' && 'text-fg-muted',
                  )}>
                  {step.label}
                </div>
                {step.description && <div className="mt-0.5 text-xs text-fg-subtle">{step.description}</div>}
              </div>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
