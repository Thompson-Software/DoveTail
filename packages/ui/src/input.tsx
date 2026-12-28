import {useId, type InputHTMLAttributes, type ReactNode, type Ref} from 'react';
import {cn} from './cn';
import {inputBase, inputFocus, inputSizes} from './input-styles';

// `size` is omitted from the native attributes: the HTML `size` (character
// width, number) collides with our 'sm' | 'md' | 'lg' control sizing.
export interface InputProps
  extends Omit<InputHTMLAttributes<HTMLInputElement>, 'size'> {
  label?: string;
  /** Helper text shown under the field. */
  helper?: string;
  /** Error message — marks the field invalid and wires aria-describedby. */
  error?: string;
  size?: 'sm' | 'md' | 'lg';
  fullWidth?: boolean;
  /** Leading icon inside the field. */
  icon?: ReactNode;
  ref?: Ref<HTMLInputElement>;
}

export function Input({
  label,
  helper,
  error,
  size = 'md',
  fullWidth = false,
  icon,
  className,
  id,
  disabled,
  ref,
  ...rest
}: InputProps) {
  const autoId = useId();
  const inputId = id ?? autoId;
  const describedBy = [helper && !error ? `${inputId}-helper` : null, error ? `${inputId}-error` : null]
    .filter(Boolean)
    .join(' ') || undefined;

  return (
    <div className={cn('flex flex-col gap-2', fullWidth && 'w-full', className)}>
      {label && (
        <label htmlFor={inputId} className="text-sm font-medium text-fg">
          {label}
        </label>
      )}
      <div className="relative">
        {icon && (
          <span className="pointer-events-none absolute inset-y-0 left-3 flex items-center text-fg-subtle">
            {icon}
          </span>
        )}
        <input
          ref={ref}
          id={inputId}
          disabled={disabled}
          aria-invalid={error ? true : undefined}
          aria-describedby={describedBy}
          className={cn(
            inputBase,
            inputFocus,
            'w-full',
            inputSizes[size],
            icon && 'pl-9',
            error && 'border-danger',
          )}
          {...rest}
        />
      </div>
      {error ? (
        <p id={`${inputId}-error`} role="alert" className="text-sm text-danger-text">
          {error}
        </p>
      ) : (
        helper && (
          <p id={`${inputId}-helper`} className="text-sm text-fg-muted">
            {helper}
          </p>
        )
      )}
    </div>
  );
}
