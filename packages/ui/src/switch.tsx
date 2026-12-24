import {useId, type InputHTMLAttributes, type ReactNode, type Ref} from 'react';
import {cn} from './cn';

export interface SwitchProps
  extends Omit<InputHTMLAttributes<HTMLInputElement>, 'type' | 'size'> {
  label?: ReactNode;
  /** Helper text under the toggle. */
  helper?: string;
  ref?: Ref<HTMLInputElement>;
}

export function Switch({
  label,
  helper,
  className,
  id,
  disabled,
  ref,
  ...rest
}: SwitchProps) {
  const autoId = useId();
  const inputId = id ?? autoId;

  return (
    <div className={cn('flex flex-col gap-1.5', className)}>
      <label
        htmlFor={inputId}
        className={cn(
          'group flex items-center gap-3',
          disabled ? 'cursor-not-allowed opacity-60' : 'cursor-pointer',
        )}>
        <input
          ref={ref}
          type="checkbox"
          role="switch"
          id={inputId}
          disabled={disabled}
          className="peer sr-only"
          {...rest}
        />
        <span
          aria-hidden="true"
          className={cn(
            'relative h-6 w-11 shrink-0 rounded-full border transition',
            'peer-focus-visible:outline-none peer-focus-visible:ring-2 peer-focus-visible:ring-accent',
            'bg-muted border-border',
            'group-has-[:checked]:border-transparent group-has-[:checked]:bg-accent-strong',
            'after:absolute after:top-1/2 after:left-0.5 after:size-5 after:-translate-y-1/2',
            'after:content-[""] after:rounded-full after:bg-surface after:shadow-xs after:transition',
            'group-has-[:checked]:after:translate-x-5 group-has-[:checked]:after:bg-accent-strong-fg',
          )}
        />
        {label && <span className="text-md text-fg">{label}</span>}
      </label>
      {helper && <p className="pl-14 text-sm text-fg-muted">{helper}</p>}
    </div>
  );
}
