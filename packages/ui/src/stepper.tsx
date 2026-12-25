import type {ReactNode} from 'react';
import {cn} from './cn';

export interface StepperStep {
  id: string;
  label: ReactNode;
  description?: ReactNode;
}

export interface StepperProps {
  steps: StepperStep[];
  /** Index of the current step (0-based). */
  current: number;
  orientation?: 'horizontal' | 'vertical';
  /** Makes completed steps clickable. */
  onStepClick?: (index: number) => void;
  className?: string;
}

/** Multi-step progress — forms, onboarding, checkout. Steps before `current`
 *  are done, `current` is active, later ones pending. */
export function Stepper({steps, current, orientation = 'horizontal', onStepClick, className}: StepperProps) {
  const vertical = orientation === 'vertical';

  return (
    <ol
      aria-label="Progress"
      className={cn(
        'flex list-none p-0',
        vertical ? 'flex-col gap-1' : 'flex-row items-start',
        className,
      )}>
      {steps.map((step, i) => {
        const state = i < current ? 'done' : i === current ? 'active' : 'pending';
        const circle = (
          <span
            aria-hidden="true"
            className={cn(
              'flex size-7 shrink-0 items-center justify-center rounded-full border-2 text-xs font-semibold transition-colors motion-reduce:transition-none',
              state === 'done' && 'border-accent-strong bg-accent-strong text-accent-strong-fg',
              state === 'active' && 'border-accent bg-surface text-accent-text',
              state === 'pending' && 'border-border bg-surface text-fg-subtle',
            )}>
            {state === 'done' ? (
              <svg width="12" height="12" viewBox="0 0 12 12" fill="none"><path d="M2 6.5l2.5 2.5L10 3.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
            ) : (
              i + 1
            )}
          </span>
        );
        const label = (
          <span className={cn('flex flex-col gap-0.5 pt-0.5', !vertical && 'items-center text-center')}>
            <span className={cn('text-sm font-medium', state === 'pending' ? 'text-fg-subtle' : 'text-fg')}>
              {step.label}
            </span>
            {step.description && <span className="text-xs text-fg-subtle">{step.description}</span>}
          </span>
        );
        const clickable = onStepClick && state === 'done';

        return (
          <li
            key={step.id}
            aria-current={state === 'active' ? 'step' : undefined}
            className={cn('m-0 flex', vertical ? 'flex-row items-start gap-3' : 'flex-1 flex-col items-center gap-2')}>
            <span className={cn('flex items-center', vertical ? 'gap-3' : 'w-full gap-3')}>
              {!vertical && (
                <span
                  aria-hidden="true"
                  className={cn(
                    'h-0.5 flex-1',
                    i === 0 ? 'bg-transparent' : i - 1 < current ? 'bg-accent' : 'bg-border',
                  )}
                />
              )}
              {clickable ? (
                <button
                  type="button"
                  onClick={() => onStepClick(i)}
                  aria-label={`Go back to ${typeof step.label === 'string' ? step.label : `step ${i + 1}`}`}
                  className="cursor-pointer rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent">
                  {circle}
                </button>
              ) : circle}
              {!vertical && (
                <span
                  aria-hidden="true"
                  className={cn(
                    'h-0.5 flex-1',
                    i === steps.length - 1 ? 'bg-transparent' : i < current ? 'bg-accent' : 'bg-border',
                  )}
                />
              )}
            </span>
            {vertical ? (
              <span className={cn('flex gap-3 pb-6', i < steps.length - 1 && 'border-l-2 border-border pl-[13px] -ml-[27px] ml-[13px]')}>
                {label}
              </span>
            ) : label}
          </li>
        );
      })}
    </ol>
  );
}
