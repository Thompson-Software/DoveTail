import {Children, isValidElement, useState} from 'react';
import type {ReactElement, ReactNode} from 'react';
import {cn} from './cn';
import {Button} from './button';
import {Stepper} from './stepper';

export interface WizardStepMeta {
  id: string;
  label: ReactNode;
  description?: ReactNode;
  /** Return false (or a message string) to block advancing. Sync only —
   *  async validation belongs in your submit handler. */
  validate?: () => boolean | string;
}

export interface FormWizardProps {
  /** Step metadata — titles drive the Stepper, validate gates advancing. */
  steps: WizardStepMeta[];
  /** One child per step, index-aligned with `steps`. */
  children: ReactNode;
  initialStep?: number;
  /** Fires when the final step validates and Complete is pressed. */
  onComplete?: () => void;
  /** Extra control — replaces the default Continue label. */
  completeLabel?: ReactNode;
  continueLabel?: ReactNode;
  backLabel?: ReactNode;
  className?: string;
}

/** Multi-step form shell — Stepper progress, per-step validation, Back /
 *  Continue navigation. Children are the step bodies, index-aligned. */
export function FormWizard({
  steps,
  children,
  initialStep = 0,
  onComplete,
  completeLabel = 'Complete',
  continueLabel = 'Continue',
  backLabel = 'Back',
  className,
}: FormWizardProps) {
  const [step, setStep] = useState(initialStep);
  const [error, setError] = useState<string | null>(null);

  const bodies = Children.toArray(children).filter(isValidElement) as ReactElement[];
  const meta = steps[step];
  const isLast = step === steps.length - 1;

  const advance = () => {
    const verdict = meta?.validate?.();
    if (verdict === false) {
      setError('Complete this step before continuing.');
      return;
    }
    if (typeof verdict === 'string') {
      setError(verdict);
      return;
    }
    setError(null);
    if (isLast) {
      onComplete?.();
      return;
    }
    setStep(step + 1);
  };

  return (
    <div className={cn('flex flex-col gap-5', className)}>
      <Stepper
        steps={steps.map((s) => ({id: s.id, label: s.label, description: s.description}))}
        current={step}
        onStepClick={(i) => {
          if (i < step) {
            setError(null);
            setStep(i);
          }
        }}
      />
      <div>{bodies[step]}</div>
      {error && (
        <p role="alert" className="text-sm text-danger">
          {error}
        </p>
      )}
      <div className="flex items-center justify-between border-t border-border-soft pt-4">
        <Button
          variant="ghost"
          size="sm"
          onClick={() => {
            setError(null);
            setStep(Math.max(0, step - 1));
          }}
          disabled={step === 0}>
          {backLabel}
        </Button>
        <span className="text-xs tabular-nums text-fg-subtle">
          Step {step + 1} of {steps.length}
        </span>
        <Button size="sm" onClick={advance}>
          {isLast ? completeLabel : continueLabel}
        </Button>
      </div>
    </div>
  );
}
