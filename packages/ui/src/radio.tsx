import {useId, type InputHTMLAttributes, type ReactNode, type Ref} from 'react';
import {cn} from './cn';

export interface RadioProps
  extends Omit<InputHTMLAttributes<HTMLInputElement>, 'type' | 'size'> {
  label?: ReactNode;
  /** Helper text under the option. */
  helper?: string;
  error?: boolean;
  ref?: Ref<HTMLInputElement>;
}

const boxBase = cn(
  'mt-0.5 flex size-4 shrink-0 items-center justify-center rounded-full border transition',
  'peer-focus-visible:outline-none peer-focus-visible:ring-2 peer-focus-visible:ring-accent',
  'peer-disabled:cursor-not-allowed peer-disabled:opacity-60',
);

export function Radio({
  label,
  helper,
  error = false,
  className,
  id,
  disabled,
  ref,
  ...rest
}: RadioProps) {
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
          type="radio"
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
            'border-border bg-surface',
            'after:block after:content-[""] after:size-2 after:rounded-full after:bg-transparent after:transition',
            'group-has-[:checked]:border-accent group-has-[:checked]:after:bg-accent',
            error && 'border-danger',
          )}
        />
        {label && <span className="text-md text-fg">{label}</span>}
      </label>
      {helper && <p className="pl-7 text-sm text-fg-muted">{helper}</p>}
    </div>
  );
}
