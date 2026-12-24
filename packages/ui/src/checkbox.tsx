import {useId, type InputHTMLAttributes, type ReactNode, type Ref} from 'react';
import {cn} from './cn';

export interface CheckboxProps
  extends Omit<InputHTMLAttributes<HTMLInputElement>, 'type' | 'size'> {
  label?: ReactNode;
  /** Helper text under the option. */
  helper?: string;
  /** Error styling + aria-invalid. */
  error?: boolean;
  ref?: Ref<HTMLInputElement>;
}

const boxBase = cn(
  'mt-0.5 flex size-4 shrink-0 items-center justify-center rounded-sm border transition',
  'peer-focus-visible:outline-none peer-focus-visible:ring-2 peer-focus-visible:ring-accent',
  'peer-disabled:cursor-not-allowed peer-disabled:opacity-60',
);

function CheckIcon() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 12 12"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="size-3">
      <path d="m2.5 6.5 2.5 2.5 4.5-5" />
    </svg>
  );
}

export function Checkbox({
  label,
  helper,
  error = false,
  className,
  id,
  disabled,
  ref,
  ...rest
}: CheckboxProps) {
  const autoId = useId();
  const inputId = id ?? autoId;

  return (
    <div className={cn('flex flex-col gap-1.5', className)}>
      <label
        htmlFor={inputId}
        className={cn(
          'group flex items-start gap-3',
          disabled ? 'cursor-not-allowed opacity-60' : 'cursor-pointer',
        )}>
        <input
          ref={ref}
          type="checkbox"
          id={inputId}
          disabled={disabled}
          aria-invalid={error || undefined}
          className="peer sr-only"
          {...rest}
        />
        <span
          aria-hidden="true"
          className={cn(
            boxBase,
            'border-border bg-surface text-transparent',
            'group-has-[:checked]:border-accent-strong group-has-[:checked]:bg-accent-strong',
            'group-has-[:checked]:text-accent-strong-fg',
            error && 'border-danger',
          )}>
          <CheckIcon />
        </span>
        {label && <span className="text-md text-fg">{label}</span>}
      </label>
      {helper && <p className="pl-7 text-sm text-fg-muted">{helper}</p>}
    </div>
  );
}
